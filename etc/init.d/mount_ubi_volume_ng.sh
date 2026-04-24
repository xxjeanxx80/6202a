#!/bin/sh
#
#  Copyright (c) 2015 TianYiComHeart SiChuan Communication Co,Ltd. 
#  All Rights Reserved
#
# Author: Tangjiahao
#
# Description: util script for mounting plugin mtd partition as UBI volume
#              for CTC smart gateway
#
#1: mtd partition name 2:ubi volume name 3:mount point

if [ $# != 3 ];then
    echo "Usage: mount_ubi_volume <MTD_PART_NAME> <UBI_VOLUME_NAME> <MNT_POINT>"
    exit 1
fi

for mtd in /sys/class/mtd/mtd[0-9] /sys/class/mtd/mtd[0-9][0-9];do
    if [ ! -f "$mtd/name" ];then
        continue
    fi

    name=`cat $mtd/name` 
    tp=`cat $mtd/type`
    if [ "$name" = "$1" -a "$tp" = "nand" ];then
        source "$mtd/uevent"
        break
    fi
done

if [ -z "$DEVNAME" ];then
    echo "get mtd '$1' info failed"
    exit 1
fi

echo "get mtd '$1' info success"
echo "DEVNAME:$DEVNAME"
echo "MAJOR:$MAJOR"
echo "MINOR:$MINOR"
MTD_NO=${DEVNAME##mtd}

#MTD_DEV=/dev/$DEVNAME
#if [ ! -c $MTD_DEV ];then
#    echo "creating mtd device '$MTD_DEV'"
#    rm -f $MTD_DEV
#    mknod $MTD_DEV c $MAJOR $MINOR
#fi

echo "attaching mtd $1($DEVNAME)..."
if ! ubiattach -m $MTD_NO;then
    MTD_DEV=/dev/$DEVNAME
    if [ ! -c $MTD_DEV ];then
        echo "creating mtd device '$MTD_DEV'"
        rm -f $MTD_DEV
        mknod $MTD_DEV c $MAJOR $MINOR
    fi
    echo "formating mtd $1($DEVNAME)..."
    ubiformat $MTD_DEV -y 

    echo "attaching mtd $1($DEVNAME) again..."
    if ! ubiattach -m $MTD_NO;then
        echo "attach ubi failed, that's impossible!!!"
        exit 1
    fi
fi

#get attached ubi device info
for ubi in /sys/class/ubi/ubi*;do
    if [ ! -f "$ubi/mtd_num" ];then
        continue
    fi
    mtd_num=`cat "$ubi/mtd_num"`

    if [ "$mtd_num" = "$MTD_NO" ];then
        source "$ubi/uevent"
        echo "attached mtd$MTD_NO to $DEVNAME"
        echo "MAJOR:$MAJOR"
        echo "MINOR:$MINOR"
        UBI_NO=${DEVNAME##ubi}
        UBI_DEVNAME=$DEVNAME
        break
    fi
done

if ! ubinfo -d $UBI_NO -N $2;then
    UBI_DEV=/dev/$UBI_DEVNAME
    if [ ! -c $UBI_DEV ];then
        echo "creating ubi device '$UBI_DEV'"
        rm -f $UBI_DEV
        mknod $UBI_DEV c $MAJOR $MINOR
    fi

    #remove exist volume first
    ubi_vol_count=`cat /sys/class/ubi/$UBI_DEVNAME/volumes_count`
    if [ $ubi_vol_count -gt 0 ];then
        for vol in /sys/class/ubi/$UBI_DEVNAME/${UBI_DEVNAME}_*;do
            vol_name=`cat $vol/name`
            echo "removing ubi volume ${UBI_DEVNAME}:${vol_name}"
            ubirmvol $UBI_DEV -N $vol_name
        done
    fi

    echo "creating ubi volume '$2'"
    ubimkvol $UBI_DEV -N $2 -m 
    #format newly create volume
    for ubi_vol in /sys/class/ubi/ubi${UBI_NO}_*; do
        if [ ! -f "$ubi_vol/name" ];then
            continue
        fi
        name=`cat "$ubi_vol/name"`
        if [ "$2" = "$name" ];then
            source "$ubi_vol/uevent"
            echo "found ubi volume '$2' node info"
            echo "DEVNAME:$DEVNAME"
            echo "MAJOR:$MAJOR"
            echo "MINOR:$MINOR"
            UBI_VOL_DEV=/dev/$DEVNAME
            break;
        fi
    done
    if [ ! -c $UBI_VOL_DEV ];then
        echo "creating ubi volume device '$UBI_VOL_DEV'"
        rm -f $UBI_VOL_DEV
        mknod $UBI_VOL_DEV c $MAJOR $MINOR
    fi

    echo "formating ubi volume '$2($UBI_VOL_DEV)'..."
    #mkfs.ubifs -v -y -x zlib "$UBI_VOL_DEV"
else
    #resize ubi volume if necessary
    UBI_FREE_LEBS=`cat /sys/class/ubi/${UBI_DEVNAME}/avail_eraseblocks`
    if [ $UBI_FREE_LEBS -gt 0 ];then
        echo "found $UBI_FREE_LEBS free lebs"

        UBI_DEV=/dev/$UBI_DEVNAME
        if [ ! -c $UBI_DEV ];then
            echo "creating ubi device '$UBI_DEV'"
            rm -f $UBI_DEV
            mknod $UBI_DEV c $MAJOR $MINOR
        fi

        for ubi_vol in /sys/class/ubi/ubi${UBI_NO}_*; do
            if [ ! -f "$ubi_vol/name" ];then
                continue
            fi
            name=`cat "$ubi_vol/name"`
            if [ "$2" = "$name" ];then
                source "$ubi_vol/uevent"
                echo "found ubi volume '$2' node info"
                echo "DEVNAME:$DEVNAME"
                echo "MAJOR:$MAJOR"
                echo "MINOR:$MINOR"
                UBI_VOL_DEV=/dev/$DEVNAME
                UBI_VOL_LEBS=`cat "$ubi_vol/reserved_ebs"`
                break;
            fi
        done
        UBI_VOL_NEW_LEBS=$(($UBI_VOL_LEBS+$UBI_FREE_LEBS))

        echo "resize ubi volume from $UBI_VOL_LEBS to $UBI_VOL_NEW_LEBS"
        ubirsvol $UBI_DEV -N $2 -S $UBI_VOL_NEW_LEBS
    fi
fi

echo "mounting ubi volume '$2' to $3..."
if ! mount -t ubifs $UBI_DEVNAME:$2 $3 -ocompr=zlib -osync ;then
    if [ -z "$UBI_VOL_DEV" ];then
        for ubi_vol in /sys/class/ubi/ubi${UBI_NO}_*; do
            if [ ! -f "$ubi_vol/name" ];then
                continue
            fi
            name=`cat "$ubi_vol/name"`
            if [ "$2" = "$name" ];then
                source "$ubi_vol/uevent"
                echo "found ubi volume '$2' node info"
                echo "DEVNAME:$DEVNAME"
                echo "MAJOR:$MAJOR"
                echo "MINOR:$MINOR"
                UBI_VOL_DEV=/dev/$DEVNAME
                break;
            fi
        done
    fi

    if [ ! -c $UBI_VOL_DEV ];then
        echo "creating ubi volume device '$UBI_VOL_DEV'"
        rm -f $UBI_VOL_DEV
        mknod $UBI_VOL_DEV c $MAJOR $MINOR
    fi

    ubiupdatevol -t $UBI_VOL_DEV
    #mkfs.ubifs -v -y -x zlib "$UBI_VOL_DEV"
    echo "mounting ubi volume '$2' to $3 again..."
    mount -t ubifs $UBI_DEVNAME:$2 $3 -ocompr=zlib -osync
fi
