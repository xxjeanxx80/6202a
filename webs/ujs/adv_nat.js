/*
Step1. 在uajax文件夹中对应的HTML文件中 拼接JSON数据，用于获取设备中的实时值
拼接注意使用JSON的格,使用 {} 包括所有的内容，请参考 nm_wifi_json.html
*/

if(window.location.pathname == "/adv_nat1.htm"){
    window.location.pathname = "/adv_nat.htm";
}
//Step2. 根据现有值初始化页面各元素
function initPages(data)
{
	datas = data;
	console.log(datas);
/*
		if(datas.ipInterfaceList.length >1)
		{
			// for ( i = 1; i < datas.ipInterfaceList.length; i++ ) {
				if(datas.ipInterfaceList[1].X_BROADCOM_COM_Upstream == "1" && datas.ipInterfaceList[1].X_BROADCOM_COM_BridgeService == "1") //桥接
				{
					var names = datas.ipInterfaceList[1].Name;
				}
				if(datas.ipInterfaceList[1].X_BROADCOM_COM_Upstream == "1") //路由
				{
					var name = datas.ipInterfaceList[1].Name;
				}
			// }
			document.getElementById("WANselect_select").length=1;
			document.getElementById("WANselect_select")[0].value=datas.ipInterfaceList[1].Name;
			document.getElementById("WANselect_select")[0].innerText=datas.ipInterfaceList[1].Name;
			initSelect();
		}
*/
		if(datas.PortForward[0].fullPath != "")
		{
			var strtable = '';
			var i,j;
			for (i = 0,j = i+2; i < datas.PortForward.length; i++) {
				strtable +="<tr>";
				strtable +="<td id='VirtualServer_"+j+"_1_table'>&nbsp;" + datas.PortForward[i].Description + "</td>";
				strtable +="<td id='VirtualServer_"+j+"_2_table'>&nbsp;" + datas.PortForward[i].ExternalPort + "</td>";
				strtable +="<td id='VirtualServer_"+j+"_3_table'>&nbsp;" + datas.PortForward[i].Protocol + "</td>";
				strtable +="<td id='VirtualServer_"+j+"_4_table'>&nbsp;" + datas.PortForward[i].InternalClient + "</td>";
				strtable +="<td id='VirtualServer_"+j+"_5_table'>&nbsp;" + datas.PortForward[i].InternalPort + "</td>";
				strtable +="<td id='VirtualServer_"+j+"_7_table' style='display: none;'>" + datas.PortForward[i].fullPath + "</td>";
				// strtable +="<td id='VirtualServer_"+j+"_6_table' align='center'><input type='checkbox' name='rml' value='RmlServer_"+j+"'></td>";
				strtable +='<td id=\'VirtualServer_"+j+"_6_table\' class="wp20 t_center"><input onclick="btnDel(this)" type="button" id="del_vpnip1" name="del_vpn" class="button_white_tred" value="移除"></td>';
				strtable +="</tr>";

				var tb = document.getElementsByClassName("table3 ")[0];
				var tblen = document.getElementsByClassName("table3 ")[0].rows.length;
				var newTr = tb.insertRow(tblen);
				newTr.innerHTML = strtable;
				strtable = '';
			}
		}
		if(datas.dmzCfg[0].IPAddress !=""){
			enabledmz.checked = true;
			$(".dmzdisplay").show();
			document.getElementsByName("dmzAddr")[0].value = datas.dmzCfg[0].IPAddress;
		}
		else{
			enabledmz.checked = false;
			$(".dmzdisplay").hide();
		}

}

//Step3.校验参数合法性
function checkForm(formid,button_id)
{
	if ( "add_nat" == button_id )
	{

	}
	else if ( "saveDMZ" == button_id )
	{
		var dmzAddrinput = document.getElementsByName("dmzAddr")[0].value;
		if ( dmzAddrinput != '' &&  valid.isValidIpAddress(dmzAddrinput) == false ) {
			alert('DMZ host address "' + dmzAddrinput + '" is invalid IP address.');
			return false;
			}

	}
	else if ( "add_vpn" == button_id )
	{

	}
	else if ( "addVpnByList" == button_id )
	{

	}
	else if ( "addVpnByMAC" == button_id )
	{

	}
	return true;
	//


}

//Step4.拼Form
function createForm(formid,button_id)
{
	var docForm = document.getElementById(formid);
	var temp = "";
	
	if ( button_id.indexOf("del_ip") != -1 )
	{
		console.log(button_id.split("_")[1]);
		console.log($("#"+button_id.split("_")[1]).text());
	}
	else if ( "add_nat" == button_id )
	{
			// var docForm = widget.getNewSubmitForm("adv_nat.htm");
        	var docForm = widget.getNewSubmitForm('adv_nat1.htm');
			docForm.appendChild(widget.createNewElem('a', 'add'));
			//var ifc = $("#WANselect_select")[0].value;
			var i;

			//if (!ifc) {
			//	alert('必须选择一条WAN连接！');
			//	return;
			//}
			docForm.appendChild(widget.createNewElem('x', "Device.NAT.PortMapping.1."));
			docForm.appendChild(widget.createNewElem('Enable', 1));
			docForm.appendChild(widget.createNewElem('Description', $("#forward_description")[0].value));
			if(isNaN($("#out_port")[0].value) || $("#out_port")[0].value < 1 || $("#out_port")[0].value > 65535) {
				alert('请输入正确的目的端口号，端口号应该在1~65535之间！');
				return false;
			}
			docForm.appendChild(widget.createNewElem('ExternalPort', $("#out_port")[0].value));
			docForm.appendChild(widget.createNewElem('ExternalPortEndRange', $("#out_port")[0].value));
			docForm.appendChild(widget.createNewElem('Protocol', $("#nat_protocol")[0].value));

			if(!valid.isValidIpAddress($("#in_ip")[0].value)) {
				alert('内部IP' + $("#in_ip")[0].value + '地址是非法IP地址.');
				return;
			}
			docForm.appendChild(widget.createNewElem('InternalClient', $("#in_ip")[0].value));

			if(isNaN($("#in_port")[0].value) || $("#in_port")[0].value < 1 || $("#in_port")[0].value > 65535) {
				alert('请输入正确的内部端口号，端口号应该在1~65535之间！');
				return false;
			}
			docForm.appendChild(widget.createNewElem('InternalPort', $("#in_port")[0].value));
            docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_InternalPortEndRange', $("#in_port")[0].value));
			
			for(i=0;i<datas.PortForward.length;i++)
			{
				if($("#forward_description")[0].value == datas.PortForward[i].Description && $("#out_port")[0].value == datas.PortForward[i].ExternalPort && $("#nat_protocol")[0].value == datas.PortForward[i].Protocol  && $("#in_ip")[0].value == datas.PortForward[i].InternalClient && $("#in_port")[0].value == datas.PortForward[i].InternalPort)
				{
					alert("此配置项已经存在!");
					return;
				}
			}
		document.body.appendChild(docForm);
		docForm.submit();
	}
	else if ( "saveDMZ" == button_id )
	{
		var docForm = widget.getNewSubmitForm("adv_nat.htm");
		if(enabledmz.checked){
			docForm.appendChild(widget.createNewElem('a', 'set'));
			docForm.appendChild(widget.createNewElem('x', datas.dmzCfg[0].fullPath ));
			docForm.appendChild(widget.createNewElem('IPAddress', document.getElementsByName("dmzAddr")[0].value));
		}
		else{
			docForm.appendChild(widget.createNewElem('a', 'set'));
			docForm.appendChild(widget.createNewElem('x', datas.dmzCfg[0].fullPath ));
			docForm.appendChild(widget.createNewElem('IPAddress', ""));
		}

		document.body.appendChild(docForm);
		docForm.submit();
	}
	else if ( button_id.indexOf("del_vpnip") != -1 )
	{
		console.log(button_id.split("_")[1]);
		console.log($("#"+button_id.split("_")[1]).text());
	}
	else if ( "add_vpn" == button_id )
	{

	}
	else if ( "intellectVPN" == button_id )
	{

	}
	else if ( "addVpnByList" == button_id )
	{

	}
	else if ( "addVpnByMAC" == button_id )
	{

	}
	//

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
	if(isAndroid)
	{
        document.getElementsByClassName("content")[0].style.width='700px';
        document.getElementsByClassName("table0")[0].style.width='700px';
	}
	
});	

function showDMZ()
{
	if ( $('#enabledmz').is(":checked") )
	{
		$(".dmzdisplay").show();
	}
	else
	{
		$(".dmzdisplay").hide();
	}
}

function showVPNHelp()
{
	if( $("#vpnhelp").is(':hidden'))　	
	{
		$("#vpnhelp").show();
		$(".vpn_tb").hide();
	}
	else
	{
		$("#vpnhelp").hide();
		$(".vpn_tb").show();
	}
}


function showIntellectVPN()
{
	if ( $('#intellectVPN').is(":checked") )
	{
		$('.intellect_VPN').show();
	}
	else
	{
		$('.intellect_VPN').hide();
	}
}

function selectVPNMode(mode)
{
	var modes = $("[name='addvpnmode']");
	for (var index = 0 ;index < modes.length  ; index++ )
	{
		if ( mode == modes[index].id )
		{
			 $("#"+modes[index].id).attr("class","button3");
		}
		else
		{
			 $("#"+modes[index].id).attr("class","button3_gray");
		}
	}
}


function initStyle()
{
	initSelect();
	showDMZ();
	showVPNHelp();
	$("[name='del_nat']").on('click',function(){
		submitForm('',this.id);		
		$("#tr_"+this.id.split("_")[1]).remove();
	});

	$("#b_addNat").on('click',function(){
		$("#a_addNat").click();
	});

	$("#add_nat").on('click',function(){
		submitForm('',"add_nat");		
	});

	$("#enabledmz").on('click',function(){
		showDMZ();
	});

	$("#saveDMZ").on('click',function(){
		submitForm('',"saveDMZ");		
	});

	$("#showVpnHelp").on('click',function(){
		showVPNHelp();	
	});

	$("#b_setVPN").on('click',function(){
		showVPNHelp();	
	});

	$("[name='del_vpn']").on('click',function(){
		submitForm('',this.id);		
		$("#tr_"+this.id.split("_")[1]).remove();
	});

	$("#b_AddVPN").on('click',function(){
		$("#a_AddVPN").click();
	});

	$("#add_vpn").on('click',function(){
		submitForm('',"add_vpn");	
	});

	$("#intellectVPN").on('click',function(){
		showIntellectVPN();
	});

	$("#saveIntellectVPN").on('click',function(){
		submitForm('',"intellectVPN");	
	});

	$("#addVpnByList").on('click',function(){
		submitForm('',"addVpnByList");	
	});

	$("#addVpnByMAC").on('click',function(){
		submitForm('',"addVpnByMAC");	
	});

	$("#vpnByService").on('click',function(){
		selectVPNMode('vpnByService');
	});

	$("#vpnByMAC").on('click',function(){
		selectVPNMode('vpnByMAC');
	});

	$("[name='delIVPN']").on('click',function(){
		console.log(this.id)		
		$("#tr_"+this.id.split("_")[1]).remove();
	});

	$("#b_addVPNByList").on('click',function(){
		$("#a_addVPNByList").click();
	});

	$("#b_addVPNByMAC").on('click',function(){
		$("#a_addVPNByMAC").click();
	});

	
	//
}
function dstWanIfChange() {
	var wanid = document.getElementById('WANselect_select').value;

}

function btnDel(lst) {
	if (lst !="") {
		var docForm = widget.getNewSubmitForm("adv_nat.htm");
		docForm.appendChild(widget.createNewElem('a', 'del'));
		docForm.appendChild(widget.createNewElem('x', lst.parentNode.parentNode.cells[5].innerText ));
		document.body.appendChild(docForm);
		docForm.submit();
	}
}



