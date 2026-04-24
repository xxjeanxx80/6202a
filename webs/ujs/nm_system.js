/*
Step1. 在uajax文件夹中对应的HTML文件中 拼接JSON数据，用于获取设备中的实时值
拼接注意使用JSON的格,使用 {} 包括所有的内容，请参考 nm_wifi_json.html
*/

var _L_onlineUpgrade_lable_msg1 = '当前已是最新版本';
var _L_onlineUpgrade_lable_msg2 = '有新版本，等待升级';
var _L_onlineUpgrade_lable_msg3 = '正在下载新版本';
var _L_onlineUpgrade_lable_msg4 = '新版本已自动下载完成，等待手动重启激活';
var _L_onlineUpgrade_lable_msg5 = '下载失败 ，请重新检测和升级';
var _L_onlineUpgrade_lable_msg6 = '已下载完成，即将重启';


var _L_upload_success = '正在进行固件升级，路由器将在完成后重启。此过程大约需要2分钟。';
var _L_upload_fail1 = '固件升级失败，系统内存不足，路由器正在重启。';
var _L_upload_fail2 = '固件升级失败，未选择固件。';
var _L_upload_fail3 = '固件升级失败，固件格式不正确。';
var _L_upload_fail4 = 'PMD校准文件已更新。 需要重新启动宽带路由器才能使更新生效。';
var _L_upload_fail5 = 'PMD temp2apd 文件已更新。 需要重新启动宽带路由器才能使更新生效。';
var _L_upload_fail6 = 'PMD json 文件已更新。 需要重新启动宽带路由器才能使更新生效。';
var _L_upload_fail7 = '固件升级失败，升级过程发生严重错误';

var timeZones = new Array();
timeZones[0] = '(GMT-12:00) International Date Line West';
timeZones[1] = '(GMT-11:00) Midway Island, Samoa';
timeZones[2] = '(GMT-10:00) Hawaii';
timeZones[3] = '(GMT-09:00) Alaska';
timeZones[4] = '(GMT-08:00) Pacific Time, Tijuana';
timeZones[5] = '(GMT-07:00) Arizona, Mazatlan';
timeZones[6] = '(GMT-07:00) Chihuahua, La Paz';
timeZones[7] = '(GMT-07:00) Mountain Time';
timeZones[8] = '(GMT-06:00) Central America';
timeZones[9] = '(GMT-06:00) Central Time';
timeZones[10] = '(GMT-06:00) Guadalajara, Mexico City, Monterrey';
timeZones[11] = '(GMT-06:00) Saskatchewan';
timeZones[12] = '(GMT-05:00) Bogota, Lima, Quito';
timeZones[13] = '(GMT-05:00) Eastern Time';
timeZones[14] = '(GMT-05:00) Indiana';
timeZones[15] = '(GMT-04:00) Atlantic Time';
timeZones[16] = '(GMT-04:00) Caracas, La Paz';
timeZones[17] = '(GMT-04:00) Santiago';
timeZones[18] = '(GMT-03:30) Newfoundland';
timeZones[19] = '(GMT-03:00) Brasilia';
timeZones[20] = '(GMT-03:00) Buenos Aires, Georgetown';
timeZones[21] = '(GMT-03:00) Greenland';
timeZones[22] = '(GMT-02:00) Mid-Atlantic';
timeZones[23] = '(GMT-01:00) Azores';
timeZones[24] = '(GMT-01:00) Cape Verde Is.';
timeZones[25] = '(GMT-00:00) Casablanca, Monrovia';
timeZones[26] = '(GMT-00:00) Greenwich Mean Time: Dublin, Edinburgh, Lisbon, London';
timeZones[27] = '(GMT+01:00) Amsterdam, Berlin, Bern, Rome, Stockholm, Vienna';
timeZones[28] = '(GMT+01:00) Belgrade, Bratislava, Budapest, Ljubljana, Prague';
timeZones[29] = '(GMT+01:00) Brussels, Copenhagen, Madrid, Paris';
timeZones[30] = '(GMT+01:00) Sarajevo, Skopje, Warsaw, Zagreb';
timeZones[31] = '(GMT+01:00) West Central Africa';
timeZones[32] = '(GMT+02:00) Athens, Istanbul, Minsk';
timeZones[33] = '(GMT+02:00) Bucharest';
timeZones[34] = '(GMT+02:00) Cairo';
timeZones[35] = '(GMT+02:00) Harare, Pretoria';
timeZones[36] = '(GMT+02:00) Helsinki, Kyiv, Riga, Sofia, Tallinn, Vilnius';
timeZones[37] = '(GMT+02:00) Jerusalem';
timeZones[38] = '(GMT+03:00) Baghdad';
timeZones[39] = '(GMT+03:00) Kuwait, Riyadh';
timeZones[40] = '(GMT+03:00) Moscow, St. Petersburg, Volgograd';
timeZones[41] = '(GMT+03:00) Nairobi';
timeZones[42] = '(GMT+03:30) Tehran';
timeZones[43] = '(GMT+04:00) Abu Dhabi, Muscat';
timeZones[44] = '(GMT+04:00) Baku, Tbilisi, Yerevan';
timeZones[45] = '(GMT+04:30) Kabul';
timeZones[46] = '(GMT+05:00) Ekaterinburg';
timeZones[47] = '(GMT+05:00) Islamabad, Karachi, Tashkent';
timeZones[48] = '(GMT+05:30) Chennai, Kolkata, Mumbai, New Delhi';
timeZones[49] = '(GMT+05:45) Kathmandu';
timeZones[50] = '(GMT+06:00) Almaty, Novosibirsk';
timeZones[51] = '(GMT+06:00) Astana, Dhaka';
timeZones[52] = '(GMT+06:00) Sri Jayawardenepura';
timeZones[53] = '(GMT+06:30) Rangoon';
timeZones[54] = '(GMT+07:00) Bangkok, Hanoi, Jakarta';
timeZones[55] = '(GMT+07:00) Krasnoyarsk';
timeZones[56] = '(GMT+08:00) Beijing, Chongqing, Hong Kong, Urumqi';
timeZones[57] = '(GMT+08:00) Irkutsk, Ulaan Bataar';
timeZones[58] = '(GMT+08:00) Kuala Lumpur, Singapore';
timeZones[59] = '(GMT+08:00) Perth';
timeZones[60] = '(GMT+08:00) Taipei';
timeZones[61] = '(GMT+09:00) Osaka, Sapporo, Tokyo';
timeZones[62] = '(GMT+09:00) Seoul';
timeZones[63] = '(GMT+09:00) Yakutsk';
timeZones[64] = '(GMT+09:30) Adelaide';
timeZones[65] = '(GMT+09:30) Darwin';
timeZones[66] = '(GMT+10:00) Brisbane';
timeZones[67] = '(GMT+10:00) Canberra, Melbourne, Sydney';
timeZones[68] = '(GMT+10:00) Guam, Port Moresby';
timeZones[69] = '(GMT+10:00) Hobart';
timeZones[70] = '(GMT+10:00) Vladivostok';
timeZones[71] = '(GMT+11:00) Magadan';
timeZones[72] = '(GMT+11:00) Solomon Is., New Caledonia';
timeZones[73] = '(GMT+12:00) Auckland, Wellington';
timeZones[74] = '(GMT+12:00) Fiji, Kamchatka, Marshall Is';

var timeZonesname = new Array();
timeZonesname[0] = 'International Date Line West';
timeZonesname[1] = 'Midway Island, Samoa';
timeZonesname[2] = 'Hawaii';
timeZonesname[3] = 'Alaska';
timeZonesname[4] = 'Pacific Time, Tijuana';
timeZonesname[5] = 'Arizona, Mazatlan';
timeZonesname[6] = 'Chihuahua, La Paz';
timeZonesname[7] = 'Mountain Time';
timeZonesname[8] = 'Central America';
timeZonesname[9] = 'Central Time';
timeZonesname[10] = 'Guadalajara, Mexico City, Monterrey';
timeZonesname[11] = 'Saskatchewan';
timeZonesname[12] = 'Bogota, Lima, Quito';
timeZonesname[13] = 'Eastern Time';
timeZonesname[14] = 'Indiana';
timeZonesname[15] = 'Atlantic Time';
timeZonesname[16] = 'Caracas, La Paz';
timeZonesname[17] = 'Santiago';
timeZonesname[18] = 'Newfoundland';
timeZonesname[19] = 'Brasilia';
timeZonesname[20] = 'Buenos Aires, Georgetown';
timeZonesname[21] = 'Greenland';
timeZonesname[22] = 'Mid-Atlantic';
timeZonesname[23] = 'Azores';
timeZonesname[24] = 'Cape Verde Is.';
timeZonesname[25] = 'Casablanca, Monrovia';
timeZonesname[26] = 'Greenwich Mean Time: Dublin, Edinburgh, Lisbon, London';
timeZonesname[27] = 'Amsterdam, Berlin, Bern, Rome, Stockholm, Vienna';
timeZonesname[28] = 'Belgrade, Bratislava, Budapest, Ljubljana, Prague';
timeZonesname[29] = 'Brussels, Copenhagen, Madrid, Paris';
timeZonesname[30] = 'Sarajevo, Skopje, Warsaw, Zagreb';
timeZonesname[31] = 'West Central Africa';
timeZonesname[32] = 'Athens, Istanbul, Minsk';
timeZonesname[33] = 'Bucharest';
timeZonesname[34] = 'Cairo';
timeZonesname[35] = 'Harare, Pretoria';
timeZonesname[36] = 'Helsinki, Kyiv, Riga, Sofia, Tallinn, Vilnius';
timeZonesname[37] = 'Jerusalem';
timeZonesname[38] = 'Baghdad';
timeZonesname[39] = 'Kuwait, Riyadh';
timeZonesname[40] = 'Moscow, St. Petersburg, Volgograd';
timeZonesname[41] = 'Nairobi';
timeZonesname[42] = 'Tehran';
timeZonesname[43] = 'Abu Dhabi, Muscat';
timeZonesname[44] = 'Baku, Tbilisi, Yerevan';
timeZonesname[45] = 'Kabul';
timeZonesname[46] = 'Ekaterinburg';
timeZonesname[47] = 'Islamabad, Karachi, Tashkent';
timeZonesname[48] = 'Chennai, Kolkata, Mumbai, New Delhi';
timeZonesname[49] = 'Kathmandu';
timeZonesname[50] = 'Almaty, Novosibirsk';
timeZonesname[51] = 'Astana, Dhaka';
timeZonesname[52] = 'Sri Jayawardenepura';
timeZonesname[53] = 'Rangoon';
timeZonesname[54] = 'Bangkok, Hanoi, Jakarta';
timeZonesname[55] = 'Krasnoyarsk';
timeZonesname[56] = 'Beijing, Chongqing, Hong Kong, Urumqi';
timeZonesname[57] = 'Irkutsk, Ulaan Bataar';
timeZonesname[58] = 'Kuala Lumpur, Singapore';
timeZonesname[59] = 'Perth';
timeZonesname[60] = 'Taipei';
timeZonesname[61] = 'Osaka, Sapporo, Tokyo';
timeZonesname[62] = 'Seoul';
timeZonesname[63] = 'Yakutsk';
timeZonesname[64] = 'Adelaide';
timeZonesname[65] = 'Darwin';
timeZonesname[66] = 'Brisbane';
timeZonesname[67] = 'Canberra, Melbourne, Sydney';
timeZonesname[68] = 'Guam, Port Moresby';
timeZonesname[69] = 'Hobart';
timeZonesname[70] = 'Vladivostok';
timeZonesname[71] = 'Magadan';
timeZonesname[72] = 'Solomon Is., New Caledonia';
timeZonesname[73] = 'Auckland, Wellington';
timeZonesname[74] = 'Fiji, Kamchatka, Marshall Is';

var timeIdx = 0;

//Step2. 根据现有值初始化页面各元素
function initPages(data)
{
	//console.log(data);

	if(data.region == "HeNan")
	{
		document.getElementById("Rebootcyclediv").style.display="";
		if(data.Rebootcycle[0].Enable == "1")
		{
			setCheckBoxValue("enablereboot","1");
		}
		else
		{
			setCheckBoxValue("enablereboot","0");
		}
		switch(data.Rebootcycle[0].Days)
		{
			case '1':
				document.getElementById("Mon").checked=true;
				break;
			case '2':
				document.getElementById("Tue").checked=true;
				break;
			case '3':
				document.getElementById("Wed").checked=true;
				break;
			case '4':
				document.getElementById("Thu").checked=true;
				break;
			case '5':
				document.getElementById("Fri").checked=true;
				break;
		}
		document.getElementById("starth").value = data.Rebootcycle[0].CycleTime.split(":")[0];
		document.getElementById("startm").value = data.Rebootcycle[0].CycleTime.split(":")[1];
	}
	else
	{
		document.getElementById("Rebootcyclediv").style.display="none";
	}

	if(data.region == "SiChuan" || data.region == "FuJian" || data.region == "ShangHai" || data.region == "ChongQing" || data.region == "GanSu")
	{
		document.getElementsByClassName("normal nm_itv")[0].parentElement.parentElement.style.display="";
    }
    else
    {
        document.getElementsByClassName("normal nm_itv")[0].parentElement.parentElement.style.display="none";
    }

	if (typeof(data.device_ip) == "string")
	{
		datas = data;
		//系统检测
		//当前版本
		$("#cur_version").text(data.deviceInfoList.SoftwareVersion)
		//最新版本
		if( data.new_csver == 0 )
		{
			$("#newest_version").text( data.deviceInfoList.SoftwareVersion )
		}
		else
		{
			$("#newest_version").text( data.new_csver )
		}
			
		if (data.new_csver == data.deviceInfoList.SoftwareVersion)
		{
            document.getElementById("versionInfoid").hidden=false;
			$("#versionInfo").text(_L_onlineUpgrade_lable_msg1);
		}
		else
		{
            document.getElementById("versionInfoid").hidden=false;
			//console.log(data.state)
			switch (data.state)
			{
				case "2":	// wait download
					$("#versionInfo").text(_L_onlineUpgrade_lable_msg2);
					break;
				case "3":	// downloading
					$("#versionInfo").text(_L_onlineUpgrade_lable_msg3);					
						setTimeout(function(){
							window.location.reload(); 
						},10000);
					break;
				case "4":	// wait reboot
					$("#versionInfo").text(_L_onlineUpgrade_lable_msg4);
					break;
				case "5":	// download fail
					$("#versionInfo").text(_L_onlineUpgrade_lable_msg5);
					break;
				case "6":	// rebooting
					$("#versionInfo").text(_L_onlineUpgrade_lable_msg6);
					setTimeout(function(){
						window.location.href="logout.htm";
					},5000);
					break;
				default:
					$("#versionInfo").text(_L_onlineUpgrade_lable_msg1);
					break;
				}
			}

		//日志
		setCheckBoxValue("enablelog",data.log[0].Status=="Enabled"?"1":"0");
		$("#LevelLog_select").val( data.log[0].LocalLogLevel);
		$("#LevelDisplay_select").val( data.log[0].LocalDisplayLevel); 
		showLogSet();	
		$("#factoryNo").text( data.device_dm);
		$("#deviceType").text( data.device_mn);
		$("#deviceNo").text( data.device_sn);
		$("#ip").text( data.device_ip);
		$("#hVersion").text( data.device_hv);
		$("#sVersion").text( data.device_sv);
	

		//时间设置
		var strArray = data.timeList[0].CurrentLocalTime.split("T");
		var strDate = strArray[0].split("-");
		var strTime = strArray[1].split(":");
		var strSecond = strTime[2].split("+");
		var d = new Date(strDate[0],(strDate[1]-parseInt(1)),strDate[2],strTime[0],strTime[1],strSecond[0]);
		
		
		$("#c_time").text( d.toLocaleDateString() + " " + d.toLocaleTimeString()  );
		setCheckBoxValue("autotime",data.timeList[timeIdx].Enable);		
		if ( data.timeList[timeIdx].Enable == "1"  )
		{
			showNTPServer("NTPServer1",data.timeList[timeIdx].NTPServer1);
			showNTPServer("NTPServer2",data.timeList[timeIdx].NTPServer2);	
			//console.log ( getTimeZoneIndex( data.timeList[timeIdx].X_BROADCOM_COM_LocalTimeZoneName) )
			$("#timezone").val( getTimeZoneIndex( data.timeList[timeIdx].X_BROADCOM_COM_LocalTimeZoneName) );

			//console.log (  timeZones[ getTimeZoneIndex(data.timeList[timeIdx].X_BROADCOM_COM_LocalTimeZoneName)]  )
			$("#currentTimeZone").text( timeZones[ getTimeZoneIndex(data.timeList[timeIdx].X_BROADCOM_COM_LocalTimeZoneName)] );
		}
		showCfgSntp();
		initSelect();
	}
	else
	{
		if ( data.indexOf("<tr>") != -1)
		{
			$("#log_table").empty();
			setTimeout(function(){						  
				$(data).appendTo($("#log_table"));
				$('<tr class="dialog_td1 b_gray">'+
						'<td class="t_center wp30"></td>'+
						'<td class="t_center wp10"></td>'+
						'<td class="t_center"></td>'+
				'</tr>').appendTo($("#log_table"));
			},200);
			
		}
	}	
}



function showNTPServer(id,server)
{
	var find = false;
	var s_option =  $("#"+id+" option");
	for ( var i = 0; i < s_option.length ; i++ )
	{
		if ( server == s_option[i].value )
		{
			$("#"+id).val(server);
			find  = true;
			break;
		}
	}
	if (!find)
	{
		$("#"+id).val("other");
		$("#tr"+id).show();
		$("#"+id+"_t").val(server);
	}
	else
	{
		$("#tr"+id).hide();
	}
}

function  showCfgSntp()
{
	if (  $('#autotime').is(":checked") )
	{
		 $(".autoCfgTime").show()
	}
	else
	{
		 $(".autoCfgTime").hide()
	}
}
//Step3.校验参数合法性
function checkForm(formid,button_id)
{
	if ( button_id == "setTime" )
	{
		
	}	
	else if ( button_id == "do_update" )
	{

	}
	return true;
}

//Step4.拼Form
function createForm(formid,button_id)
{
	var docForm = document.getElementById(formid);
	var temp = "";
	
	if ( button_id == "setTimeCfg" )
	{
		docForm.appendChild(widget.createNewElem('a', "set" ));
		docForm.appendChild(widget.createNewElem('x', datas.timeList[0].fullPath));

		docForm.appendChild(widget.createNewElem('Enable', $("#autotime").is(":checked")?"1":"0" ));
		if ( $("#NTPServer1").val() == "other" )
		{
			docForm.appendChild(widget.createNewElem('NTPServer1', $("#NTPServer1_t").val() ));
		}
		else
		{
			docForm.appendChild(widget.createNewElem('NTPServer1',$("#NTPServer1").val() ));
		}

		if ( $("#NTPServer2").val() == "other" )
		{
			docForm.appendChild(widget.createNewElem('NTPServer2', $("#NTPServer2_t").val() ));
		}
		else
		{
			docForm.appendChild(widget.createNewElem('NTPServer2',$("#NTPServer2").val() ));
		}
		docForm.appendChild(widget.createNewElem('NTPServer3', "" ));
		docForm.appendChild(widget.createNewElem('NTPServer4', "" ));
		docForm.appendChild(widget.createNewElem('NTPServer5', "" ));
		console.log( getTimeZoneOffset( $("#timezone").val() ) )
		console.log( getTimeZoneName( $("#timezone").val())   )

		$('<input type="hidden" name="LocalTimeZone" value="'+  getTimeZoneOffset( $("#timezone").val() ) +'">').appendTo( $("#") );
		$('<input type="hidden" name="X_BROADCOM_COM_LocalTimeZoneName" value="'+  getTimeZoneName( $("#timezone").val()) +'">').appendTo(    $("#"+formid) );
		
	

	}
	else if ( "logset" == button_id )
	{
		docForm.appendChild(widget.createNewElem('a', "set" ));
		docForm.appendChild(widget.createNewElem('x', datas.log[0].fullPath));
		docForm.appendChild(widget.createNewElem('Status',  $('#enablelog').is(":checked")?"Enabled":"Disabled" ));

		if (  $('#enablelog').is(":checked") )
		{			docForm.appendChild(widget.createNewElem('LocalLogLevel', $('#LevelLog_select').val() ));
			docForm.appendChild(widget.createNewElem('LocalDisplayLevel',  $('#LevelDisplay_select').val()  ));
		}		
	}
	else if ( "submitreboot" == button_id )
	{
		docForm.appendChild(widget.createNewElem('a', "set" ));
		docForm.appendChild(widget.createNewElem('x', datas.Rebootcycle[0].fullPath));

		if (  $('#enablereboot').is(":checked") )
		{
			docForm.appendChild(widget.createNewElem('Enable',  1));
		}	
		else
		{
			docForm.appendChild(widget.createNewElem('Enable',  0));
		}	
		if(document.getElementById("Mon").checked)
			docForm.appendChild(widget.createNewElem('Days',  "1"));
		if(document.getElementById("Tue").checked)
			docForm.appendChild(widget.createNewElem('Days',  "2"));
		if(document.getElementById("Wed").checked)
			docForm.appendChild(widget.createNewElem('Days',  "3"));
		if(document.getElementById("Thu").checked)
			docForm.appendChild(widget.createNewElem('Days',  "4"));
		if(document.getElementById("Fri").checked)
			docForm.appendChild(widget.createNewElem('Days',  "5"));

		var timereboot = document.getElementById("starth").value +":"+document.getElementById("startm").value;
		docForm.appendChild(widget.createNewElem('CycleTime',  timereboot));
	}
	else if ( button_id == "checkVersion" )
	{
		doSubmit2("nm_system.htm","action=check");
		
	}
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
	writeTimeZoneList();
	initStyle();	
	transPage();	
	
    var u = navigator.userAgent;
	var isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
	var isAndroid = u.indexOf('Android') > -1 || u.indexOf('Adr') > -1;
	if(isAndroid)
	{
        document.getElementsByClassName("content")[0].style.width='700px';
        document.getElementsByClassName("table0")[0].style.width='700px';
	}
});	


function ntpServerShow(id)
{
	if ( $("#"+id).val() == "other")
	{
		 $("#tr"+id).show()
	}
	else
	{
		$("#tr"+id).hide()
	}
}

function showLogCheck()
{
	if ( datas.log[0].Status == "Disabled")
	{
		$(".logcheck").hide();
	}
	else
	{
		$(".logcheck").show();
	}
}
function showLogSet()
{
	if ( $('#enablelog').is(":checked") )
	{
		$(".logset").show();
		showLogCheck();
	}
	else
	{
		$(".logset").hide();
		$(".logcheck").hide();
	}
}



function initStyle()
{
	//initSelect();
	$("#NTPServer1").on('change',function(){
		ntpServerShow( "NTPServer1" );
	});

	$("#NTPServer2").on('change',function(){
		ntpServerShow( "NTPServer2" );
	});

	$("#submitreboot").on('click',function(){
		submitForm('','submitreboot');
	});

	$("#setTime").on('click',function(){
		$("#_setTime").click();
	});

	$("#CommitTimeCfg").on('click',function(){
		var docForm = widget.getNewSubmitForm("nm_system.htm");

		docForm.appendChild(widget.createNewElem('a', 'set'));
		docForm.appendChild(widget.createNewElem('x', datas.timeList[0].fullPath));
		docForm.appendChild(widget.createNewElem('Enable', $("#autotime").is(":checked")?"1":"0" ));
		if ( $("#NTPServer1").val() == "other" )
		{
			docForm.appendChild(widget.createNewElem('NTPServer1', $("#NTPServer1_t").val() ));
		}
		else
		{
			docForm.appendChild(widget.createNewElem('NTPServer1', $("#NTPServer1").val() ));
		}
		if ( $("#NTPServer2").val() == "other" )
		{
			docForm.appendChild(widget.createNewElem('NTPServer2', $("#NTPServer2_t").val() ));
		}
		else
		{
			docForm.appendChild(widget.createNewElem('NTPServer2', $("#NTPServer2").val() ));
		}

		docForm.appendChild(widget.createNewElem('NTPServer3',""));
		docForm.appendChild(widget.createNewElem('NTPServer4',""));
		docForm.appendChild(widget.createNewElem('NTPServer5',""));
		// docForm.appendChild(widget.createNewElem('LocalTimeZone',getTimeZoneOffset( $("#timezone").val() )));
		// docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_LocalTimeZoneName',escape(getTimeZoneName( $("#timezone").val()))));
		document.body.appendChild(docForm);
		docForm.submit();
		// doSubmit("nm_system_json.htm",content_type,parameters);
	});
	
	$("#refresh_log").on('click',function(){
		doSubmit2("uajax/nm_system_logs_json.htm","");
	});
	
	$("#b_log").on('click',function(){
		doSubmit2("uajax/nm_system_logs_json.htm","");
		$("#a_log").click();
	});

	$("#down_log").on('click',function(){
		var code = 'location="downsyslog.conf"';
		eval(code);
	});

	
	$("#factory_reset").on('click',function(){
		$("#a_restore_info").click();
	});

	$("#do_restore_cfg").on('click',function(){
		$("#a_update_cfg_notice").click();
		$.ajax({
			url			: "devicemng_restoreinfo.htm",
			type		: "post",
			async		: true,
			error		: function(){
				console.log("服务加载错误，错误代码：" + arguments[1]);
			},
			success		: function(data){
				setTimeout(function(){						  
					var loc = 'indexnew.htm';
					var code = 'window.top.location="' + loc + '"';
					/*
					if ( enblPopWin == '1' ) {
						loc = 'index.html';
						code = 'location="' + loc + '"';
					}
					*/
					eval(code);
				},40000);
			}
		});		
		return;
	});

	$("#backup_cfg").on('click',function(){
		//submitForm('','backup_cfg');
		 var loc = 'backupsettings.conf';
		 var code = 'location="' + loc + '"';
		 eval(code);
	});

	$("#b_update_cfg").on('click',function(){
		$("#a_update_cfg").click();
	});

	$("#cfgfile1").on('click',function(){
		$("#cfgfile2").click();
	});

	$("#cfgfile2").on('change',function(){
		$("#cfgfile1").val( $("#cfgfile2").val() );
	});

	$("#do_update_cfg").on('click',function(){
		//submitForm('','do_update_cfg');
		var formdata= new FormData($("#form_upgrade_cfg")[0]);
		$.ajax({
			url			: "uploadsettings.cgi",
			type		: "post",
			async		: true,
			data		: formdata,
			dataTyle    :"html",
			//contentType : content_t,
			processData: false,
            contentType : false,
			error		: function(){
				console.log("服务加载错误，错误代码：" + arguments[1]);
			},
			success		: function(data){
				if(data)
				{				
					console.log(data);	
					var temp = data.split("';");
					var result ,enblPopWin;
					for (var index = 0 ;index < temp.length ;index++ )
					{
						if (temp[index].indexOf("var idxStr = ") != -1 )
						{
							result = temp[index].split("'")[1];
						}
					}
					for (var index = 0 ;index < temp.length ;index++ )
					{
						if (temp[index].indexOf("var enblPopWin = ") != -1 )
						{
							enblPopWin = temp[index].split("'")[1];
						}
					}
					$("#restore_status").html(msg[  getMsgIndex(result) ]);
                    if ( getMsgIndex(result) == 0 )
                    {
                        setTimeout(function(){
                            var loc = 'indexnew.htm';
                            var code = 'window.top.location="' + loc + '"';
                            eval(code);
                        },30000);
                    }
                }
			}
		});
		$("#cfgfile1").val("");
		$("#a_update_cfg_notice").click();
		
	});

	$("#checkVersion").on('click',function(){
		submitForm('','checkVersion');	
		// $("#a_checkVersion_notice").click();
	});

	$("#enablelog").on('click',function(){
		showLogSet();		
	});

	$("#autotime").on('click',function(){
		showCfgSntp();	
	});

	$("#save_log").on('click',function(){
		submitForm('','logset');
	});	

}


function getIndexByLevel(level)
{
	if( level == "Emergency")
		return 0;
	else if( level == "Alert")
		return 1;
	else if( level == "Critical")
		return 2;
	else if( level == "Error")
		return 3;
	else if( level == "Warning")
		return 4;
	else if( level == "Notice")
		return 5;
	else if( level == "Informational")
		return 6;
	else if( level == "Debug")
		return 7;
}

function autoRunM3_1(mark)
{
	if(typeof(mark) == "undefined")
	{
		return;
	}

	if(mark == "show_log")
	{
		view_log();
	}
}


function getTimeZoneIndex(timeZoneName) {
  var i = 0, ret = 4;  // default to Pacific time

  for ( var i = 0; i < timeZonesname.length; i++ ) {
    if ( timeZones[i].substr(12).search(timeZoneName) != -1 )
      break;
  }

  if ( i < timeZones.length )
    ret = i;

  return ret;
}

function getTimeZoneName(idx) {
  var str = timeZonesname[idx];
  var ret = '';

  ret = str;

  return ret;
}

function getTimeZoneOffset(idx) {

  var str = timeZones[idx];
  console.log("getTimeZoneOffset:" + idx + "  " + str)
  var ret = '';

  if ( idx != 25 && idx != 26 )
    ret = str.substr(4, 6);

  return ret;
}

function writeTimeZoneList() {
	$("#timezone").empty()
	for( var i = 0; i < timeZones.length; i++ )
		$("<option value=" + i + ">" + timeZones[i] + "</option>").appendTo( $("#timezone"));
}