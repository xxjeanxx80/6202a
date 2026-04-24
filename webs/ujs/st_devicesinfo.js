/*
Step1. ��uajax�ļ����ж�Ӧ��HTML�ļ��� ƴ��JSON���ݣ����ڻ�ȡ�豸�е�ʵʱֵ
ƴ��ע��ʹ��JSON�ĸ�,ʹ�� {} �������е����ݣ���ο� nm_wifi_json.html
*/

//Step2. ��������ֵ��ʼ��ҳ���Ԫ��
function initPages(data)
{
	datas = data;
	console.log(datas);
	listDevices();
	// initPageParams_();
    //��ʱ����
        axisData = (new Date()).toLocaleTimeString().replace(/^\D*/, '');

        //var v_flow_u = 0;
        //var v_flow_d = 0;

        //for(var h=0;h<datas.EthernetInterfaceStats.length ;h++) {
        //    v_flow_u=v_flow_u+parseInt(datas.EthernetInterfaceStats[h].BytesSent);
        //    v_flow_d=v_flow_d+parseInt(datas.EthernetInterfaceStats[h].BytesReceived);
        //}
        //v_flow_u=v_flow_u/1024;//1024Byte(???)=1KB
        //v_flow_d=v_flow_d/1024;

        //var down_total = v_flow_d;
        //var up_total = v_flow_u;

		var v_flow_u =0;
		var v_flow_d =0;
		if(datas.GetHostDownUpData[0]=="")
		{
			v_flow_u=0;
			v_flow_d=0;
		}
		else{
			v_flow_u=parseInt(datas.GetHostDownUpData[0].split("|")[1]);
			v_flow_d=parseInt(datas.GetHostDownUpData[0].split("|")[0]);
		}

        //upstream speed
        //var up_flow_unit_str = v_flow_u>1024 ? "MB":"KB";
		var up_flow_unit_str = v_flow_u>1073741824 ? "GB" : (v_flow_u>1048576 ? "MB":"KB");
		if(up_flow_unit_str == "GB")
		{
			var up_flow_val = v_flow_u/1073741824;
		}
        if(up_flow_unit_str == "MB")
        {
            var up_flow_val = v_flow_u/1048576;
        }
        if(up_flow_unit_str == "KB")
        {
            var up_flow_val = v_flow_u/1024;
        }
        $("#upstatus").html(_L_Menu2_Status_upstream_speed + " " + up_flow_val.toFixed(2) + up_flow_unit_str);

        //download speed
        //var down_flow_unit_str = v_flow_d>1024 ? "MB":"KB";
		var down_flow_unit_str = v_flow_d>1073741824 ? "GB" : (v_flow_d>1048576 ? "MB":"KB");
		if(down_flow_unit_str == "GB")
		{
			var down_flow_val = v_flow_d/1073741824;
		}
        if(down_flow_unit_str == "MB")
        {
            var down_flow_val = v_flow_d/1048576;
        }
        if(down_flow_unit_str == "KB")
        {
            var down_flow_val = v_flow_d/1024;
        }
        $("#downstatus").html(_L_Menu2_Status_downstream_speed + " " + down_flow_val.toFixed(2) + down_flow_unit_str);

        //5G ssid
        if(datas.WlanChan[1].Enable == '1')
        {
            $("#wlan_5g_enable").html("5G " + _L_Menu2_Status_wlan_enabled);
        }
        else
        {
            $("#wlan_5g_enable").html("<font color='red'>5G " + _L_Menu2_Status_wlan_disabled + '</font>');
        }

        //2.4G ssid
        if(datas.WlanChan[0].Enable == '1')
        {
            $("#wlan_2_4g_enable").html("2.4G " + _L_Menu2_Status_wlan_enabled);
        }
        else
        {
            $("#wlan_2_4g_enable").html("<font color='red'>2.4G " + _L_Menu2_Status_wlan_disabled + '</font>');
        }

        //2.4G ssid
        if(datas.WlanChan[0].Enable == '1')
        {
            $("#wlan_2_4g_enable").html("2.4G " + _L_Menu2_Status_wlan_enabled);
        }
        else
        {
            $("#wlan_2_4g_enable").html("<font color='red'>2.4G " + _L_Menu2_Status_wlan_disabled + '</font>');
        }

        // $('#linktype').html(datas.wanInfo[0].wanType);
        // $('#ipaddr').html(datas.wanInfo[0].ipAddr);
        // $('#gwaddr').html(datas.wanInfo[0].gateway);
        // $('#dns').html(datas.wanInfo[0].dns);

        // initPageParams();

//<----��ʱʱ��������λ����
}

//Step3.У������Ϸ���
function checkForm(formid, button_id)
{
	return true;
}

//Step4.ƴForm
function createForm(formid, button_id)
{
	//var docForm = $('#cfgForm').empty();

	idx = button_id.charAt(6);
	// mac = datas.hostsInfo[idx].mac;
	// console.log(idx +","+mac);

	// var submitForm = document.getElementById(formid);
	var submitForm = widget.getNewSubmitForm('st_devicesinfo.htm');
	//do not allow surfing
	if($('#' + button_id)[0].checked)
	{
		submitForm.appendChild(widget.createNewElem('a', 'set'));
		submitForm.appendChild(widget.createNewElem('x', $('#' + button_id)[0].parentNode.parentNode.parentNode.parentNode.childNodes[1].innerHTML));
		submitForm.appendChild(widget.createNewElem('InternetAccess', "2"));
	}
	else
	{
		submitForm.appendChild(widget.createNewElem('a', 'set'));
		submitForm.appendChild(widget.createNewElem('x', $('#' + button_id)[0].parentNode.parentNode.parentNode.parentNode.childNodes[1].innerHTML));
		submitForm.appendChild(widget.createNewElem('InternetAccess', "0"));
	}
	document.body.appendChild(submitForm);
	submitForm.submit();
}



//Step5 submitForm() ,������common.js�в���Ҫ�ض����ύ�ɹ����ص����ݻ��Զ�����initPages��ʼ��ҳ��


//���²��ֲ���Ҫ��

//PageOnloadʱ����
$(document).ready(function(){
	display_Init();
    initPages(datas);
    initPageParams_();
	initStyle();
	var u = navigator.userAgent;
	var isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
	var isAndroid = u.indexOf('Android') > -1 || u.indexOf('Adr') > -1;
	if(isiOS)
	{
		var win_width = $(window).width();
		if(win_width < 600){
			document.getElementById("topframe").style.width= '700px'
			document.getElementById("menu2").style.width = '700px';
			document.getElementsByClassName("content_out")[0].style.width='700px';

		}
	}
	
});

function initStyle()
{

}
/*********************/

/****���ƴ�ӣ����ڲο� Start ***/


function initPageParams_()
{
    setInterval(function(){
        if ($('a[rel*=leanModal]').length)
        {
            $('a[rel*=leanModal]').leanModal({ top : 100, closeButton: ".modal_close" });
        }
        commonActions();
        doSubmit(filepath,content_type,"");
    },5100);//<----定时时间间隔，单位毫秒
}

function checkIsBlackDevice(macaddress)
{
	blackrules = datas.macFilterInfo;

	for ( var bi = 0 ; bi < blackrules.length ; bi++ )
	{
		if ( macaddress == blackrules[bi].SourceMAC && blackrules[bi].Enable == '1')
		{
			return true;
		}
	}

	return false;
}

function checkIsInBlackList(macaddress)
{
	blackrules = datas.macFilterInfo;

	for ( var bi = 0 ; bi < blackrules.length ; bi++ )
	{
		if ( macaddress == blackrules[bi].SourceMAC)
		{
			return true;
		}
	}

	return false;
}

function listDevices()
{
	$("#devices_eth").empty();
	$("#devices_2g").empty();
	$("#devices_5g").empty();

	var pic = "phone";
	var $newdevice ;

	var ischecked = "";

	data = datas.HostsList;
	for ( var i = 0 ; i < data.length ; i++ ) {
		if (data[i].Active == 1) {

			if(datas.WlanRepeater[0].Enable == 1 && ((datas.WlanRepeater[0].SelectRadio == "1" && data[i].Layer1Interface.indexOf("SSID.1")>-1 )|| (datas.WlanRepeater[0].SelectRadio == "2" && data[i].Layer1Interface.indexOf("SSID.5")>-1) ))
			{
                continue;
			}
			if (data[i].Layer1Interface.indexOf("Ethernet") > -1) {
				pic = "pc";
			}
			//else if ( data[i].type == "pad" )
			//{
			//	pic = "phone1";
			//}
			else {
				pic = "phone";
			}

			ischecked = "";
			for ( var j = 0 ; j < datas.cpuInfo[0].split("}").length-1 ; j++ ){
              if(data[i].IPAddress == datas.cpuInfo[0].split("}")[j].split("|")[2])
			  {
			  	var ontimedevice = datas.cpuInfo[0].split("}")[j].split("|")[1];
				if(ontimedevice == 0 || ontimedevice == undefined || ontimedevice == "undefined" || ontimedevice == "")
                {
					ontimedevice = "0";
                }
			  	var HostName = datas.cpuInfo[0].split("}")[j].split("|")[3];
			  }
			}
				/*if ( checkIsBlackDevice(data[i].mac) )
                 {
                 ischecked = "";
                 }
                 else
                 {
                 ischecked = "checked";
                 }*/
			var newWalh = '<tr>' +
				'		<td class="table_title3_td wp20 center" style="display: none;">' + data[i].fullPath + '</td>' +
				'		<td class="table_title3_td wp30 center">' +
				'			<span><div class="smallicons st_' + pic + '"></div></span>' +
				'			<span>' + HostName + '</span>' +
				'		</td>' +
				'		<td class="table_title3_td wp20 center">' + data[i].IPAddress + '</td>' +
				'		<td class="table_title3_td wp20 center">' + data[i].PhysAddress + '</td>' +
				'		<td class="table_title3_td wp20 center">' + ontimedevice + '</td>' +
				'		<td class="table_title3_td wp10 center">' +
				'			<ul class="Switch">	' +
				'			<li>' +
				'				<input type="checkbox" onchange="commitChange(this)" name="device' + i + '" id="device' + i + '" ' + ischecked + ' />' +
				'				<label for="device' + i + '"><em></em></label>' +
				'			</li>' +
				'		</ul>' +
				'		</td>' +
				'	</tr>';
	//		if(ontimedevice == "")
	//		{
	//			newWalh = "";
	//		}
			$newdevice = $(newWalh);

			if (data[i].Layer1Interface.indexOf("Ethernet") > -1) {
				$newdevice.appendTo($("#devices_eth"));
			}
			else if (data[i].Layer1Interface.indexOf("SSID") > -1) {
				var show5gor2g = data[i].Layer1Interface;
				show5gor2g = show5gor2g.split(".");
				if (parseInt(show5gor2g[3]) >=5) {
					$newdevice.appendTo($("#devices_5g"));
				}
				else {
					$newdevice.appendTo($("#devices_2g"));
				}
			}
			if(data[i].InternetAccess == "0"){
				$newdevice[0].childNodes[11].children[0].children[0].children[0].checked= false;
			}
			else{
				$newdevice[0].childNodes[11].children[0].children[0].children[0].checked =true;
			}

		}
	}
}


function commitChange(obj)
{

	submitForm(NULL, obj.id);

}

/****���ƴ�ӣ����ڲο� end***/

