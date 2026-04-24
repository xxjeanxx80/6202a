/*
Step1. 在uajax文件夹中对应的HTML文件中 拼接JSON数据，用于获取设备中的实时值
拼接注意使用JSON的格,使用 {} 包括所有的内容，请参考 nm_wifi_json.html
*/

//Step2. 根据现有值初始化页面各元素
function initPages(data)
{
	datas = data;
	console.log(datas);
	setQosMode("qosautomode");

    // spped_u.innerHTML = datas.devRateLimit.UpBandWidth;
    // spped_d.innerHTML = datas.devRateLimit.DnBandWidth;
	//addToWifiQosTable("AAAA","192.168.1.100","25kbps","无限制","235kbps","无限制");
	//addToWifiQosTable("BBB","192.168.1.101","26kbps","无限制","265kbps","无限制");
	//最高速度限制
	// if(datas.RouterLimit[0].MaxUp_bw == "0"){
	// 	document.getElementById("spped_u").innerHTML="无限制";
	// 	document.getElementById("spped_u_mbps").innerHTML="";
	// }
	// else{
	// 	document.getElementById("spped_u").innerHTML=datas.RouterLimit[0].MaxUp_bw;
	// }
	// if(datas.RouterLimit[0].MaxDown_bw == "0"){
	// 	document.getElementById("spped_d").innerHTML="无限制";
	// 	document.getElementById("spped_d_mbps").innerHTML="";
	// }
	// else{
	// 	document.getElementById("spped_d").innerHTML=datas.RouterLimit[0].MaxDown_bw;
	// }


	//WI-FI限速
	$('#tb_wifi_qos').html("");
	var getHostLimitlist=datas.getHostLimit[0];
	getHostLimitlist=getHostLimitlist.split("/");
	for(var s = 0;s < getHostLimitlist.length ; s++){
		if(getHostLimitlist[s] == ""){
			;
		}
		else{
			var HostLimitval = getHostLimitlist[s].split("|");
			var HostLimitip=HostLimitval[0];
			var HostLimitname=HostLimitval[1];
			// if(HostLimitip)

			for ( var j = 0 ; j < datas.cpuInfo[0].split("}").length-1 ; j++ ){
				if(HostLimitval[1] == datas.cpuInfo[0].split("}")[j].split("|")[2])
				{
					var HostLimitname = datas.cpuInfo[0].split("}")[j].split("|")[3];
				}
			}

			if(HostLimitval[0] == ""){
				HostLimitname = "未知设备";
			}
			var up_s=HostLimitval[3];
			if(HostLimitval[3] == "0"){
				up_s = "无限制";
			}
			else{
				up_s =up_s + "Mbps";
			}
			var down_s=HostLimitval[4];
			if(HostLimitval[4] == "0"){
				down_s = "无限制";
			}
			else{
				down_s = down_s + "Mbps";
			}
			var limit_up_s=HostLimitval[5];
			if(HostLimitval[5] == "0"){
				limit_up_s = "无限制";
			}
			else{
				limit_up_s = limit_up_s + "Mbps";
			}
			var limit_down_s=HostLimitval[6];
			if(HostLimitval[6] == "0"){
				limit_down_s = "无限制";
			}
			else{
				limit_down_s = limit_down_s + "Mbps";
			}

			addToWifiQosTable(HostLimitname,HostLimitval[1],HostLimitval[2],up_s,down_s,limit_up_s,limit_down_s,s);
			//加载家庭Wi-Fi限速设置弹窗
			$("#b_setWiFiQos_"+s+"").on('click',function(){
				addToWifiTableSet(this.id);
				$("#a_setWiFiQos").click();
			});
		}

	}
	//访客Wi-Fi限速
	// if(datas.GuestLimit[0].MaxUp_bw == "0"){
	// 	document.getElementById("spped_u_guest").innerHTML="无限制";
	// 	document.getElementById("spped_u_guest_mbps").innerHTML="";
	// }
	// else{
	// 	document.getElementById("spped_u_guest").innerHTML=datas.GuestLimit[0].MaxUp_bw;
	// }
	// if(datas.GuestLimit[0].MaxDown_bw == "0"){
	// 	document.getElementById("spped_d_guest").innerHTML="无限制";
	// 	document.getElementById("spped_d_guest_mbps").innerHTML="";
	// }
	// else{
	// 	document.getElementById("spped_d_guest").innerHTML=datas.GuestLimit[0].MaxDown_bw;
	// }
	//mac ip maxup maxdown
}

//Step3.校验参数合法性
function checkForm(formid,button_id)
{
	if ( "setSpeed" == button_id )
	{

	}
	else if ( "saveWifiSpeed" == button_id )
    {
		var reg = /^[0-9]\d*$/;
		if(!reg.test(document.getElementById("mac1_up").value)){
			alert("请输入整数");
			return 0;
		}
    }
	else if ( "saveGuestSpeed" == button_id )
	{

	}

	return true;
}

//Step4.拼Form
function createForm(formid,button_id)
{
	$('#'+formid ).empty();
	var docForm = document.getElementById(formid);
	var temp = "";
	//最高速度限制
	if ( "setSpeed" == button_id )
	{
		docForm.appendChild(widget.createNewElem('a', 'set'));
		docForm.appendChild(widget.createNewElem('x', datas.devRateLimit.fullPath ));
		// docForm.appendChild(widget.createNewElem('MaxUp_bw', document.getElementById("upspeed").value));
		// docForm.appendChild(widget.createNewElem('MaxDown_bw', document.getElementById("downspeed").value ));
        docForm.appendChild(widget.createNewElem('Enable', "1" ));
        docForm.appendChild(widget.createNewElem('UpBandWidth', $("#upspeed").val()));
        docForm.appendChild(widget.createNewElem('DnBandWidth', $("#downspeed").val()));
	}
	else if ( "qosautomode" == button_id )
	{

	}
	else if ( "qosgamemode" == button_id )
	{

	}
	else if ( "qosnetmode" == button_id )
	{

	}
	else if ( "qosvideomode" == button_id )
	{

	}
    else if ( "saveWifiSpeed" == button_id )
    {
		for(var h = 0 ; h < datas.Hostlist.length ; h++ ){
			if(datas.Hostlist[h].PhysAddress == document.getElementById("wifisetmac").innerHTML &&  datas.Hostlist[h].IPAddress == document.getElementById("wifisetip").innerHTML){
				/***********************打标记 begin******************/
				var bw_flag_tx = [];
				var bw_flag_rx = [];
				var index_tx = 1;
				var index_rx = 1;
				for(var b = 0 ; b < datas.CustomHosts.length ; b++ ){
					if( datas.CustomHosts[b].Up_bw_Mark > 0 ){
						bw_flag_tx[datas.CustomHosts[b].Up_bw_Mark-1]="1";
					}
					else{
						bw_flag_tx[b] = "0" ;
					}
					if( datas.CustomHosts[b].Down_bw_Mark > 0 ){
						bw_flag_rx[datas.CustomHosts[b].Down_bw_Mark-1]="1";
					}
					else{
						bw_flag_rx[b] = "0" ;
					}
				}

				for(index_tx = 0; index_tx < bw_flag_tx.length; index_tx++)
				{
					if ('0' == bw_flag_tx[index_tx])
					{
						break;
					}
				}
				index_tx++;
				for(index_rx = 0; index_rx < bw_flag_rx.length; index_rx++)
				{
					if ('0' == bw_flag_rx[index_rx])
					{
						break;
					}
				}
				index_rx++;
				/***********************打标记 end******************/
				var bw_Mark_flag = 0;
				if(datas.CustomHosts[0].fullPath != ""){
					for(var c = 0 ; c < datas.CustomHosts.length ; c++ ){
						if(datas.CustomHosts[c].PhysAddress == document.getElementById("wifisetmac").innerHTML){
							docForm.appendChild(widget.createNewElem('a', 'set'));
							docForm.appendChild(widget.createNewElem('x', datas.CustomHosts[c].fullPath ));
							if(datas.CustomHosts[c].Up_bw_Mark == 0){
								docForm.appendChild(widget.createNewElem('Up_bw_Mark',index_tx));
							}
							else{
								docForm.appendChild(widget.createNewElem('Up_bw_Mark',datas.CustomHosts[c].Up_bw_Mark));
							}
							if(datas.CustomHosts[c].Down_bw_Mark == 0){
								docForm.appendChild(widget.createNewElem('Down_bw_Mark',index_rx));
							}
							else{
								docForm.appendChild(widget.createNewElem('Down_bw_Mark',datas.CustomHosts[c].Down_bw_Mark));
							}
							bw_Mark_flag = 1
						}
					}
				}

				if(bw_Mark_flag == 0 || datas.CustomHosts[0].fullPath == ""){
					docForm.appendChild(widget.createNewElem('a', 'add'));
					if(datas.CustomHosts[0].fullPath == ""){
						docForm.appendChild(widget.createNewElem('x', "Device.Custom_Hosts.1." ));
					}
					else{
						var custom_Hosts_add=datas.CustomHosts.length;
						docForm.appendChild(widget.createNewElem('x', "Device.Custom_Hosts."+(custom_Hosts_add+1)+"." ));
					}

					docForm.appendChild(widget.createNewElem('PhysAddress',document.getElementById("wifisetmac").innerHTML));
					docForm.appendChild(widget.createNewElem('IPAddress',document.getElementById("wifisetip").innerHTML));
					docForm.appendChild(widget.createNewElem('Up_bw_Mark',index_tx));
					docForm.appendChild(widget.createNewElem('Down_bw_Mark',index_rx));
				}
				var macup_value = 0;
				if(document.getElementById("mac1_up").value == ""){
					macup_value = 0;
				}
				else{
					macup_value = document.getElementById("mac1_up").value;
				}
				var macdown_value = 0;
				if(document.getElementById("mac1_down").value == ""){
					macdown_value = 0;
				}
				else{
					macdown_value = document.getElementById("mac1_down").value;
				}
				docForm.appendChild(widget.createNewElem('MaxUp_bw_kB',parseInt(macup_value)*1024/8+""));
				docForm.appendChild(widget.createNewElem('MaxDown_bw_kB',parseInt(macdown_value)*1024/8+""));
				docForm.appendChild(widget.createNewElem('active',datas.Hostlist[h].Active));
			}
		}

    }
	else if ( "saveGuestSpeed" == button_id )
	{
		docForm.appendChild(widget.createNewElem('a', 'set'));
		docForm.appendChild(widget.createNewElem('x', datas.GuestLimit[0].fullPath ));
		docForm.appendChild(widget.createNewElem('MaxUp_bw', document.getElementById("guestUpspeed").value));
		docForm.appendChild(widget.createNewElem('MaxDown_bw', document.getElementById("guestDownspeed").value ));
	}


}



//Step5 submitForm() ,定义在common.js中不需要重定。提交成功后返回的数据会自动调用initPages初始化页面




//Step6 transPage();
function transPage()
{
	//translate("id","值");


}


//以下部分不需要动
function addToWifiQosTable(dev,ip,mac,up_s,down_s,limit_up_s,limit_down_s,sid)
{
	$('<tr class="table_title1_td5">'+
	'		<td  class="t_left  wp20" rowspan=2>'+dev+'</td>'+
	'		<td class="wp20">'+ip+'</td>'+
//	'		<td class="wp20"><span><div class="smallicons up "></div></span>'+up_s+'</td>'+
	'		<td class="wp20"><span><div class="smallicons up "></div></span>'+limit_up_s+'</td>'+
	'		<td class="wp20" rowspan=2><input type="button" class="button3 setQosspeedlimitbtn" value="限速设置" id="b_setWiFiQos_'+sid+'" ></td>'+
	'	</tr>'+
	'	<tr class="table_title1_td5">		'+										
	'		<td class="wp20">'+mac+'</td>'+
//	'		<td class="wp20"><span><div class="smallicons down "></div></span>'+down_s+'</td>'+
	'		<td class="wp20"><span><div class="smallicons down "></div></span>'+limit_down_s+'</td>'+
	'	</tr>').appendTo($('#tb_wifi_qos'));

}
//家庭Wi-Fi限速设置
function addToWifiTableSet(speedlimitindx){
	$('#table_wifi_set').html("");
	var s=speedlimitindx.split("b_setWiFiQos_");
	s=s[1];
	var getHostLimitlist=datas.getHostLimit[0];
	getHostLimitlist=getHostLimitlist.split("/");
	var HostLimitval = getHostLimitlist[s].split("|");
	var HostLimitname=HostLimitval[0];
	if(HostLimitval[0] == ""){
		HostLimitname = "未知设备";
	}
	var up_s=HostLimitval[3];
	if(HostLimitval[3] == "0"){
		up_s = "无限制";
	}
	var down_s=HostLimitval[4];
	if(HostLimitval[4] == "0"){
		down_s = "无限制";
	}
	$('<tr class="table_title1_td5">'+
		'<td  rowspan=2 class="wp20">'+HostLimitname+'</td>'+
		'<td class="wp20" id="wifisetip">'+HostLimitval[1]+'</td>'+
		'<td class="wp20"><span><div class="smallicons up "></div>'+up_s+'</span>Kbps</td>'+
		'<td  rowspan=2 class="wp20"><input type="text" class="input_text3" id="mac1_up">Mbps</td>'+
		'<td  rowspan=2 class="wp20"><input type="text" class="input_text3" id="mac1_down">Mbps</td>'+
		'</tr>'+
		'<tr class="table_title1_td5 border_bottom">'+
		'<td class="wp20" id="wifisetmac">'+HostLimitval[2]+'</td>'+
		'<td class="wp20"><span><div class="smallicons down "></div>'+down_s+'</span>Kbps</td>'+
		'</tr>').appendTo($('#table_wifi_set'));

}
//PageOnload时调用
$(document).ready(function(){
	display_Init();
	initPageParams();
	initStyle();	
	transPage();	

	var u = navigator.userAgent;
	var isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
	var isAndroid = u.indexOf('Android') > -1 || u.indexOf('Adr') > -1;
	if(isAndroid)
	{
        document.getElementsByClassName("content")[0].style.width='750px';
        document.getElementsByClassName("table0")[0].style.width='700px';
	}
});	


function setQosMode(mode)
{
	var modes = $("[name='qosmode']");
	for (var index = 0 ;index < modes.length  ; index++ )
	{
		if ( mode == modes[index].id )
		{
			 $("#"+modes[index].id).attr("class","button2");
		}
		else
		{
			 $("#"+modes[index].id).attr("class","button2_gray");
		}
	}
}


function initStyle()
{
	$("#b_qos").on('click',function(){//Qos限速按钮
	
	});

	$("#b_setSpeed").on('click',function(){
		$("#a_setSpeed").click();
	});

	$("#saveSpeed").on('click',function(){
		$("#lean_overlay").click();
		submitForm('','setSpeed');
	});

	$("[name='qosmode']").on('click',function(){
		submitForm('',this.id);
		setQosMode(this.id);
	});

	$("#saveWifiSpeed").on('click',function(){
		$("#lean_overlay").click();
		submitForm('',"saveWifiSpeed");
	});

	$("#b_setGuestQos").on('click',function(){
		$("#a_setGuestQos").click();
	});

	$("#saveGuestSpeed").on('click',function(){
		$("#lean_overlay").click();
		submitForm('',"saveGuestSpeed");
	});
}