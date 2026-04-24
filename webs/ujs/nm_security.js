/*
Step1. 在uajax文件夹中对应的HTML文件中 拼接JSON数据，用于获取设备中的实时值
拼接注意使用JSON的格,使用 {} 包括所有的内容，请参考 nm_wifi_json.html
*/
var AdminPass="";
var _L_alert_usr_mng_1 = '旧密码输入错误!';
var _L_alert_usr_mng_2 = '密码两次输入不一致!';
var _L_alert_usr_mng_3 = '密码长度必须是6~16位!';
var _L_alert_usr_mng_4 = '密码不能包含空格!';
var _L_alert_usr_mng_5 = '用户密码长度不能超过15个字符!';
var _L_alert_usr_mng_6 = '密码必须包含数字、英文字母、特殊符号且大于等于8位(特殊符号包括~!@#$%^&*等)!';
//var _L_alert_usr_mng_7 = '新密码不能与旧密码相同!';
var _L_alert_usr_mng_8 = '密码修改成功';
var _L_alert_usr_mng_9 ='用户账号不能包含空格!';
var _L_alert_usr_mng_10 ='用户账号不能为空';
var _L_alert_usr_mng_11 ='密码不能为空';

if(window.location.pathname == "/nm_security1.htm"){
    window.location.pathname = "/nm_security.htm";
}
//Step2. 根据现有值初始化页面各元素
function initPages(data)
{
	datas = data;
	console.log(datas);
	if(data.region == "SiChuan" || data.region == "FuJian" || data.region == "ShangHai" || data.region == "ChongQing" || data.region == "GanSu")
	{
		document.getElementsByClassName("normal nm_itv")[0].parentElement.parentElement.style.display="";
    }
    else
    {
        document.getElementsByClassName("normal nm_itv")[0].parentElement.parentElement.style.display="none";
    }
    newadmin.value=datas.loginCfgList[0].UserUserName;
    newadmin.disabled =true;

	AdminPass=datas.loginCfgList[0].UserPassword;

	if(datas.FilterPolicy.length>0 && datas.FilterPolicy[0].fullPath != "")
	{
		if(datas.FilterPolicy[0].Enable == 1)
		{
			wifiaccess.checked = "true";
			showWifiAccess();
			var strtable="";
			if(datas.FilterPolicy[0].Policy == "1")
			{
				mode.children[0].children[0].className="sf-radio-icon";
				mode.children[1].children[0].className="sf-radio-icon sf-radio-selected";

				if(datas.FilterMac[0].fullPath=="")
				{
					;
				}
				else{
					for(var i=0;i<datas.FilterMac.length;i++)
					{
						strtable +="<tr id='white_mac"+(i+1)+"'>\n";
						strtable +="<td  class='table_title1_td wp30'>" +datas.FilterMac[i].Dev+ "</td>\n";
						strtable +="<td  class='wp30' id='black_mac"+(i+1)+"_addr'>" + datas.FilterMac[i].Mac + "</td>\n";
						strtable +="<td><input onclick='btnDel(this)' type='button' name='deleteMac' id='d_b_mac"+(i+1)+"' value='移除' class='button_white_tred'></td>\n";
                        strtable +="<td id='deleteMac"+i+"_5_table' style='display: none;'>" + datas.FilterMac[i].fullPath + "</td>";
						strtable +="</tr'>\n";
					}
					var tb = document.getElementById('whitetable1');
					tb.innerHTML = strtable;
					strtable = "";
                    whitetable1.style.display="";
				}
			}
			else{
				mode.children[0].children[0].className="sf-radio-icon sf-radio-selected";
				mode.children[1].children[0].className="sf-radio-icon";

				if(datas.FilterMac[0].fullPath=="")
				{
					;
				}
				else{
					for(var i=0;i<datas.FilterMac.length;i++)
					{
						strtable +="<tr id='black_mac"+(i+1)+"'>\n";
						strtable +="<td  class='table_title1_td wp30'>" +datas.FilterMac[i].Dev+ "</td>\n";
						strtable +="<td  class='wp30' id='black_mac"+(i+1)+"_addr'>" + datas.FilterMac[i].Mac + "</td>\n";
						strtable +="<td><input  onclick='btnDel(this)' type='button' name='deleteMac' id='d_b_mac"+(i+1)+"' value='移除' class='button_white_tred'></td>\n";
						strtable +="<td id='deleteMac"+i+"_5_table' style='display: none;'>" + datas.FilterMac[i].fullPath + "</td>";
						strtable +="</tr'>\n";
					}
					var tb = document.getElementById('blacktable1');
					tb.innerHTML = strtable;
					strtable = "";
                    blacktable1.style.display="";
				}
			}
		}
	}
    /*parent control list*/
    $("#pCtrlMacList").empty();
    var pCmaclist = data.parentControlList;
    var tr = '';
    var days='';
    if (pCmaclist.length >= 1 && pCmaclist[0].fullPath != "")
    {
        for( var i = 0; i < pCmaclist.length; i++)
        {
            if(pCmaclist[i].MACAddress.length == 0)
                continue;

            tr ="<tr>";
            tr +='<td class="table_title1_td">' + pCmaclist[i].MACAddress + '</td>';
            days = "";

            if(pCmaclist[i].Days.indexOf("Mon") != -1)
                days +="周一" + " ";
            if(pCmaclist[i].Days.indexOf("Tue") != -1)
                days +="周二" + " ";;
            if(pCmaclist[i].Days.indexOf("Wed") != -1)
                days +="周三" + " ";;
            if(pCmaclist[i].Days.indexOf("Thu") != -1)
                days +="周四" + " ";;
            if(pCmaclist[i].Days.indexOf("Fri") != -1)
                days +="周五" + " ";;
            if(pCmaclist[i].Days.indexOf("Sat") != -1)
                days +="周六" + " ";;
            if(pCmaclist[i].Days.indexOf("Sun") != -1)
                days +="周天" + " ";;

            tr += '<td ><input type="text" class="input_text4" id="mac1date" readonly value="'+days+'"></td>';
            tr += '<td ><input type="text" class="input_text3" id="mac1start" readonly value="'+pCmaclist[i].StartTime+'"></td>';
            tr += '<td ><input type="text" class="input_text3" id="mac1end" readonly value="'+pCmaclist[i].EndTime+'"></td>';
            tr += '<td ><input type="checkbox" name="pCmacList_del"></td>';
            tr +="</tr>";

            $( tr  ).appendTo($("#pCtrlMacList"));
        }
    }

    //广域网访问控制
    if(datas.urlmode.Enable == "1")
    {
        setCheckBoxValue("urlFilter_enable","1");
        showurllist();
        $("#URLListFilterMode_select").val(datas.urlmode.ExcludeMode);
        $("._urlfilter").show();
    }
    else
    {
        setCheckBoxValue("urlFilter_enable","0");
        $("._urlfilter").hide();
    }
}

//Step3.校验参数合法性
function checkForm(formid,button_id)
{
	if ( "addDeviceAuto" ==  button_id )
	{

	}
	else if ( "addManualAuto" ==  button_id )
	{
		if (deviceName.value.length == 0) {
			alert('请输入设备名称！');
			return 0;
		}
		if (deviceMac.value.length == 0 )
		{
			alert( "请输入MAC地址" );
			return false;
		}
		else if ( valid.isValidMacAddress( deviceMac.value) == false )
		{
			alert("非法的MAC地址");
			return false;
		}

	}
    else if ( "addPCtrl" == button_id )
    {

    }
    else if ("delPCtrl" == button_id)
    {

    }
	else if ( "modifyManagerPassword" ==  button_id )
	{
		if ($("#oldpassword").val() != AdminPass)
		{
			alert(_L_alert_usr_mng_1);
			return false;
		}
		if ($("#newpassword1").val() != $("#newpassword2").val())
		{
			alert(_L_alert_usr_mng_2);
			return false;
		}
		var re = /^(?=.*\d)(?=.*[a-zA-Z])(?=.*[~!@#$%^&*])[\da-zA-Z~!@#$%^&*]{8,}$/; //判断字符串是否为数字,//若判断正整数，则后边是：/^[1-9]+[0-9]*]*$/
		if (!re.test($("#newpassword2").val()))
		{
			alert(_L_alert_usr_mng_6);
			return false;
		}
		if ($("#newpassword1").val().indexOf(' ') != -1)
		{
			alert(_L_alert_usr_mng_4);
			return false;
		}
		if($("#newadmin").val().indexOf(' ') != -1){
			alert(_L_alert_usr_mng_9);
			return false;
		}
		if($("#newadmin").val() == ""){
			alert(_L_alert_usr_mng_10);
			return false;
		}
		if ($("#newpassword1").val() == "")
		{
			alert(_L_alert_usr_mng_11);
			return false;
		}

		$("#go").click();
		setTimeout(function(){
			$("#lean_overlay").click();
		}, 10000);

	}
	else if ( "managerAccess" ==  button_id )
	{

	}
	else if ( "addManagerMacAddress" ==  button_id )
	{

	}
    else if ( "_L_nm_sec_addUrlfilter" ==  button_id )
    {
        if ( valid.isURL( $("#urlAddress").val() ) == false )
        {
            alert(_L_nm_sec_alert_url_error);//URL��ַ��ʽ����ȷ��
            return false;
        }


        for(var i=0;i<datas.urlfilterList.length;i++)
        {
            if(datas.urlfilterList[i].fullPath.indexOf('X_BROADCOM_COM_UrlFilterListObj') != -1 &&
                datas.urlfilterList[i].UrlAddress.toLowerCase() == $("#urlAddress").val().toLowerCase())
            {
                alert(_L_nm_sec_alert_url_exist_error);
                return false;
            }

        }
    }
	return true;
}

//Step4.拼Form
function createForm(formid,button_id)
{
	$('#'+formid ).empty();
	var docForm = document.getElementById(formid);
	var temp = "";
	var docForm = widget.getNewSubmitForm("nm_security1.htm");
	
	if ( "addDeviceAuto" ==  button_id )
	{

	}
	if(button_id == ""){
        if ( wifiaccess.checked == true)
        {
            docForm.appendChild(widget.createNewElem('a', 'set'));
            docForm.appendChild(widget.createNewElem('x', "Device.FilterPolicy." ));
            docForm.appendChild(widget.createNewElem('Enable',  "1" ));
        }
        if ( wifiaccess.checked == false ) {
            docForm.appendChild(widget.createNewElem('a', 'set'));
            docForm.appendChild(widget.createNewElem('x', "Device.FilterPolicy."));
            docForm.appendChild(widget.createNewElem('Enable', "0"));

            if(datas.FilterMac[0].fullPath != ""){
                for(var i=0;i<datas.FilterMac.length;i++)
                {
                    docForm.appendChild(widget.createNewElem('a', 'del'));
                    docForm.appendChild(widget.createNewElem('x', datas.FilterMac[i].fullPath));
                }
            }

        }
    }


    else if ( "addManualAuto" ==  button_id )
	{
		docForm.appendChild(widget.createNewElem('a', 'set'));
		docForm.appendChild(widget.createNewElem('x', "Device.FilterPolicy." ));
		docForm.appendChild(widget.createNewElem('Enable',  "1" ));
		if(mode.children[0].outerHTML.indexOf('sf-radio-selected') >-1)
		{
			docForm.appendChild(widget.createNewElem('Policy',  "0" ));
			if(datas.FilterPolicy[0].Policy == "1" && datas.FilterMac[0].fullPath !="")
            {
                for(var i=0;i<datas.FilterMac.length;i++)
                {
                    docForm.appendChild(widget.createNewElem('a', 'del'));
                    docForm.appendChild(widget.createNewElem('x', datas.FilterMac[i].fullPath));
                }
            }
		}
		else{
			docForm.appendChild(widget.createNewElem('Policy',  "1" ));
            if(datas.FilterPolicy[0].Policy == "0" && datas.FilterMac[0].fullPath !="")
            {
                for(var i=0;i<datas.FilterMac.length;i++)
                {
                    docForm.appendChild(widget.createNewElem('a', 'del'));
                    docForm.appendChild(widget.createNewElem('x', datas.FilterMac[i].fullPath));
                }
            }
		}
		docForm.appendChild(widget.createNewElem('a', 'add'));
		docForm.appendChild(widget.createNewElem('x', "Device.FilterMac.0." ));
		docForm.appendChild(widget.createNewElem('Mac',  deviceMac.value ));
		docForm.appendChild(widget.createNewElem('Dev',  deviceName.value ));


	}
	else if ( button_id.indexOf('white_mac') != -1 )
	{
		console.log(  $("#"+button_id+"_addr").text() );
	}
	else if (  button_id.indexOf('black_mac') != -1 )
	{
		console.log(  $("#"+button_id+"_addr").text() );
	}
	else if (  button_id.indexOf("manager_mac") != -1)
	{
		console.log(  $("#"+button_id+"_addr").text() );
	}
	else if ( "modifyManagerPassword" ==  button_id )
	{
		docForm.appendChild(widget.createNewElem('a', 'set'));
		docForm.appendChild(widget.createNewElem('x', datas.loginCfgList[0].fullPath ));
		// docForm.appendChild(widget.createNewElem('UserUserName',  $("#newadmin").val() ));
		docForm.appendChild(widget.createNewElem('UserPassword',  $("#newpassword1").val() ));
	}
    else if ( "addPCtrl" == button_id )
    {

    }
	else if ( "managerAccess" ==  button_id )
	{

	}
	else if ( "addManagerMacAddress" ==  button_id )
	{

	}
	else if(button_id.indexOf("black_mac") >-1)
	{
		docForm.appendChild(widget.createNewElem('a', 'del'));
		docForm.appendChild(widget.createNewElem('x', "Device.FilterMac.0." ));
	}
    else if ( "_L_nm_sec_addUrlfilter" ==  button_id )
    {
        docForm.appendChild(widget.createNewElem('a', 'add'));
        docForm.appendChild(widget.createNewElem('x', 'Device.X_BROADCOM_COM_UrlFilterCfg.X_BROADCOM_COM_UrlFilterListCfgObj.{i}.'));
        docForm.appendChild(widget.createNewElem('UrlAddress', $('#urlAddress').val()));
        docForm.appendChild(widget.createNewElem('Enable', '1'));
    }
    else if ( button_id.indexOf("del_urlfilterList") != -1 )
    {
        docForm.appendChild(widget.createNewElem('a', 'del' ));
        docForm.appendChild(widget.createNewElem('x', $("#path_"+ button_id.split("_")[1] ).text()  ));
    }
    else if ( "urlFilter_func" ==  button_id )
    {
        docForm.appendChild(widget.createNewElem('a', 'set'));
        docForm.appendChild(widget.createNewElem('x', 'Device.X_BROADCOM_COM_UrlFilterCfg.'));
        docForm.appendChild(widget.createNewElem('Enable', $('#urlFilter_enable').is(":checked")?'1':'0'));
    }
    else if ( "_L_nm_surf_submitpCtrl" == button_id )
    {
        var mac = $('#devicemac').val();
        var day = new Array(7);
        var days = "";
        var indexVal = 0;
        var stime = '0:0';
        var etime = '23:59';
        var end_time = 23*60+59;
        var start_time = 0;

        console.log("mac is "+mac);

        if (mac == "" )
        {
            alert( _L_nm_surf_pc_alert_mac);//������MAC��ַ��
            return false;
        }
        else if ( valid.isValidMacAddress( mac) == false )
        {
            alert(_L_nm_surf_pc_alert_mac_1);//MAC��ַ��ʽ����
            return false;
        }

        var startTime1 = $('#starth').val();
        var startTime2 = $('#startm').val();
        var startTime=startTime1+":"+startTime2;
        console.log("startTime is "+startTime);

        vals = startTime.split( ':' );
        hour = eval( vals[0] );
        min = eval( vals[1] );
        start_time = hour*60+min;
        stime = startTime;

        var endTime1 = $('#endh').val();
        var endTime2 = $('#endm').val();
        var endTime=endTime1+":"+endTime2;

        if(endTime == "00:00" && startTime=="00:00")
            endTime = "23:59";

        vals = endTime.split( ':' );
        hour = eval( vals[0] );
        min = eval( vals[1] );
        end_time = hour* 60 + min;
        etime = endTime;

        if( end_time < start_time )
        {
            alert( _L_nm_surf_pc_alert_time); //��ʼʱ��Ӧ���ڽ���ʱ�䣡
            return;
        }

        if( $('#Mon').is(":checked") )
        {
            day[indexVal] = "Mon";
            indexVal +=1;
        }

        if( $('#Tue').is(":checked") )
        {
            day[indexVal] = "Tue";
            indexVal +=1;
        }
        if( $('#Wed').is(":checked") )
        {
            day[indexVal] = "Wed";
            indexVal +=1;
        }

        if( $('#Thu').is(":checked") )
        {
            day[indexVal] = "Thu";
            indexVal +=1;
        }

        if( $('#Fri').is(":checked") )
        {
            day[indexVal] = "Fri";
            indexVal +=1;
        }

        if( $('#Sat').is(":checked") )
        {
            day[indexVal] = "Sat";
            indexVal +=1;
        }

        if( $('#Sun').is(":checked") )
        {
            day[indexVal] = "Sun";
            indexVal +=1;
        }

        if( indexVal == 0 )
        {
            alert(_L_nm_surf_pc_alert_days); //��ѡ�����ڣ�
            return;
        }
        for(var i =0; i < indexVal; i++)
        {
            if(days.length==0)
                days = day[i];
            else
                days+=','+day[i];
        }

        docForm.appendChild(widget.createNewElem('a', 'add'));
        docForm.appendChild(widget.createNewElem('x', "Device.X_BROADCOM_COM_AccessTimeRestriction."));
        docForm.appendChild(widget.createNewElem('Enable', "1"));
        docForm.appendChild(widget.createNewElem('Days', days));
        docForm.appendChild(widget.createNewElem('StartTime', stime));
        docForm.appendChild(widget.createNewElem('EndTime', etime));
        docForm.appendChild(widget.createNewElem('MACAddress', mac));
    }
    else if ("delPCtrl" == button_id)
    {
        //var parentControl = $("#parentControl");
        var checkboxs;
        var flag = 0;
        checkboxs = $("[name=pCmacList_del]");
        for ( var i = 0; i < checkboxs.length; i++)
        {
            console.log("checkbox is "+checkboxs[i].checked);
            if ( checkboxs[i].checked == true)
            {
                widget.setFormAction(docForm, 'del', datas.parentControlList[i].fullPath);
                flag++;
            }
        }

        if ( flag == 0)
        {
            alert(_L_nm_surf_pc_alert_delete); //��ѡ��Ҫɾ������Ŀ��
            return;
        }
    }
    else if ( "_L_nm_sec_ModeSave_button" ==  button_id )
    {

        for(var i=0;i<datas.urlfilterList.length;i++)
        {
            if(datas.urlfilterList[i].fullPath.indexOf('X_BROADCOM_COM_UrlFilterListCfgObj') == -1)
                continue;
            docForm.appendChild(widget.createNewElem('a', 'del'));
            docForm.appendChild(widget.createNewElem('x', datas.urlfilterList[i].fullPath));
        }

        docForm.appendChild(widget.createNewElem('a', 'set'));
        docForm.appendChild(widget.createNewElem('x', 'Device.X_BROADCOM_COM_UrlFilterCfg.'));
        docForm.appendChild(widget.createNewElem('ExcludeMode', $('#URLListFilterMode_select').val()));
    }
	document.body.appendChild(docForm);
	docForm.submit();
}



//Step5 submitForm() ,定义在common.js中不需要重定。提交成功后返回的数据会自动调用initPages初始化页面




//Step6 transPage();
function transPage()
{
	//translate("id","值");


}


//以下部分不需要动

//PageOnload时调用
$(document).ready(function(){
	display_Init();
	initPageParams();
	initStyle();	
	transPage();	
	
	var u = navigator.userAgent;
    var isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
    var isAndroid = u.indexOf('Android') > -1 || u.indexOf('Adr') > -1;
	if( isAndroid)
	{
        document.getElementsByClassName("content")[0].style.width='700px';
        document.getElementsByClassName("table0")[0].style.width='700px';
	}
});	

function showBlackOrWhite()
{
	if ( "black" == $("#mode").sfcheckbox('getVal'))
	{
		$("#blacktable1").show();
		$("#whitetable1").hide();
        $("#blacktable").show();
        $("#whitetable").hide();
	}
	else
	{
		$("#blacktable1").hide();
		$("#whitetable1").show();
        $("#blacktable").hide();
        $("#whitetable").show();
	}

}

function showWifiAccess()
{
	if ( $('#wifiaccess').is(":checked") )
	{
		$(".access").show();
		showBlackOrWhite();
	}
	else
	{
		$(".access").hide();
	}
}
function showurllist()
{
    $("#urllist_table").empty();
    console.log("urlfilterlist is "+datas.urlfilterList.length);
    for(var i=0;i<datas.urlfilterList.length;i++)
    {
        if(datas.urlfilterList[i].fullPath.indexOf('X_BROADCOM_COM_UrlFilterListCfgObj') != -1)
        {
            var urlfilter = "";

            $('<tr><td class="hidden" id="path_urlfilterList'+i+'">'+ datas.urlfilterList[i].fullPath+'</td>'+
                '<td class="table_title1_td wp10 t_center">'+(i+1)+'</td>'+

                '<td class="table_title1_td wp30 t_center">'+datas.urlfilterList[i].UrlAddress+urlfilter+'</td>'+
                '<td class="table_title1_td t_center">'+
                '   <input type="button" name="del_urlfilter" id="del_urlfilterList'+i+'" class="button_white_tred" value="移除">'+
                '</td></tr>').appendTo($("#urllist_table"));
        }
    }
    $("[name=del_urlfilter]").on('click',function() {
        var id = this.id;
        var indx = this.id.split("del_urlfilterList")[1];
        //console.log("indx is "+indx+"url is "+datas.urlfilterList[indx].UrlAddress);
        submitForm('',id);
    });

}
function showUrlFilter()
{
    if ( $('#urlFilter_enable').is(":checked") )
    {
        $("._urlfilter").show();
    }
    else
    {
        $("._urlfilter").hide();
    }
}
function initParentCAddTable()
{
    $('#devicemac').val("");
    $('#Mon').prop("checked",false);
    $('#Tue').prop("checked",false);
    $('#Wed').prop("checked",false);
    $('#Thu').prop("checked",false);
    $('#Fri').prop("checked",false);
    $('#Sat').prop("checked",false);
    $('#Sun').prop("checked",false);

    $('#starth').val("00");
    $('#startm').val("00");
    $('#endh').val("00");
    $('#endm').val("00");
}
function initStyle()
{
	$('#mode').sfcheckbox();

	$('#mode').on('click',function() {  //radio
			if ( "black" == $("#mode").sfcheckbox('getVal') )
			{
				$('#radio').sfcheckbox('setVal','white');
			}
			else
			{
				$('#radio').sfcheckbox('setVal','black');
			}
			showBlackOrWhite();
	});

	// $("[name='deleteMac']").on('click',function() {
	// 	var temp = this.id.split("_");
	// 	var remove_tr = $("#mode").sfcheckbox('getVal')+'_' +temp[2];
	// 	submitForm('',remove_tr);
	// 	$("#"+remove_tr).remove();
	// });

	$("#addDeviceByList").on('click',function() {  
		$("#adddevicebylist").click();
	});

	$("#addDeviceManual").on('click',function() {  
		$("#adddevicemanual").click();
	});

    $("[name=addPCtrl]").on('click',function(){
        initParentCAddTable();
        $("#pctrl").click();
    });

    $("#_L_nm_surf_submitpCtrl").on('click',function() {
        submitForm('','_L_nm_surf_submitpCtrl');
    });

    $("[name=delPCtrl]").on('click',function(){
        submitForm('','delPCtrl');
    });

	$("#addDeviceAuto").on('click',function() {  
		submitForm('','addDeviceAuto');
	});

	$("#addManualAuto").on('click',function() {  
		submitForm('','addManualAuto');
	});

	$("#modifymanagerPassword").on('click',function() {  
		submitForm('','modifyManagerPassword');
	});

	$("#b_addManagerMac").on('click',function() {  
		$("#addManagerMac").click();
	});

	$("#addManagerMacAddress").on('click',function() {  
		submitForm('','addManagerMacAddress');
	});

	$("[name='del_managermac']").on('click',function() {  
		submitForm('',this.id);	
		$("#tr_"+this.id).remove();		
	});

	$("#wifiaccess").on('click',function() {  
		showWifiAccess();
        submitForm('','');
	});

    $("#_L_nm_sec_b_addUrlfilter").on('click',function() {
        $("#addUrlfilter").click();
    });

    $("#_L_nm_sec_addUrlfilter").on('click',function() {

        if(submitForm('','_L_nm_sec_addUrlfilter') == true)
        {
            $("#lean_overlay").click();
        }
    });
    $("#urlFilter_enable").on('click',function() {
        showUrlFilter();
        submitForm('','urlFilter_func');
    });
    $("#_L_nm_sec_ModeSave_button").on('click',function() {
        if(datas.urlmode.ExcludeMode != $('#URLListFilterMode_select').val())
        {
            confirm_window("警告！控制模式切换时将会清空已有的URL列表，确认吗？", function(){
                submitForm('','_L_nm_sec_ModeSave_button');
            });
        }
        else
        {
            alert("配置未改变");
            return false;
        }
    });
    showWifiAccess();
    // showUrlFilter();
	// showAccess();
}
function btnDel(lst) {
	if (lst !="") {
		var docForm = widget.getNewSubmitForm("nm_security1.htm");
		docForm.appendChild(widget.createNewElem('a', 'del'));
		docForm.appendChild(widget.createNewElem('x', lst.parentNode.parentNode.cells[3].innerText ));
		document.body.appendChild(docForm);
		docForm.submit();
	}
}
