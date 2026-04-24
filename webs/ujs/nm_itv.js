
/*
Step1. 在uajax文件夹中对应的HTML文件中 拼接JSON数据，用于获取设备中的实时值
拼接注意使用JSON的格,使用 {} 包括所有的内容，请参考 nm_wifi_json.html
*/

//Step2. 根据现有值初始化页面各元素
function initPages(data)
{
	datas = data;
	console.log(datas);

	setCheckBoxValue("enablevlan", datas.WanBridgeInfo[0].Enable );
	$("#vlanid").val(datas.WanBridgeInfo[0].VlanMuxId);
	if(datas.WanBridgeInfo[0].BindIfname.indexOf("eth1") >-1)
	document.getElementById("Wan_SSID_checkbox1").checked = true;
	else
	document.getElementById("Wan_SSID_checkbox1").checked = false;

	if(datas.WanBridgeInfo[0].BindIfname.indexOf("eth2") >-1)
	document.getElementById("Wan_SSID_checkbox2").checked = true;
	else
	document.getElementById("Wan_SSID_checkbox2").checked = false;

	if(datas.WanBridgeInfo[0].BindIfname.indexOf("eth3") >-1)
	document.getElementById("Wan_SSID_checkbox3").checked = true;
	else
	document.getElementById("Wan_SSID_checkbox3").checked = false;

	if(datas.WanBridgeInfo[0].BindIfname.indexOf("eth4") >-1)
	document.getElementById("Wan_SSID_checkbox4").checked = true;
	else
	document.getElementById("Wan_SSID_checkbox4").checked = false;

	if(datas.WanBridgeInfo[0].BindIfname.indexOf("wl0") >-1)
	document.getElementById("Wan_SSID_checkbox5").checked = true;
	else
	document.getElementById("Wan_SSID_checkbox5").checked = false;

	if(datas.WanBridgeInfo[0].BindIfname.indexOf("wl1") >-1)
	document.getElementById("Wan_SSID_checkbox6").checked = true;
	else
	document.getElementById("Wan_SSID_checkbox6").checked = false;

	initStyle();
}

//Step3.校验参数合法性
function checkForm(formid,button_id)
{
	if ( "saveitv" == button_id )
	{
		with(document.getElementById('form_itv')) {
			if(enablevlan.checked == true) {
					enVlanMux = 1;
					
					if(vlanid.value == "") {
						alert("请输入VLAN ID值!");
						return 0;
					}
					vlanMuxId = parseInt(vlanid.value);
					
					if(enVlanMux && (vlanMuxId < 1 || vlanMuxId > 4094 || isNumber(vlanid.value) == false)) {
						alert("VLAN ID : " + vlanid.value + " 非法，取值范围(1--4094)");
						return 0;
					}
				}
		}
	}
	return true;
}

//Step4.拼Form
function createForm(formid,button_id)
{
	var docForm = document.getElementById(formid);
	var temp = "";
	var bindethwl = "";
	if ( "saveitv" == button_id )
	{
		docForm.appendChild(widget.createNewElem('a', 'set'));
		docForm.appendChild(widget.createNewElem('x', datas.WanBridgeInfo[0].fullPath));
		docForm.appendChild(widget.createNewElem('Enable', $("#enablevlan").is(":checked")?"1":"0" ));
		docForm.appendChild(widget.createNewElem('VlanMuxId', $("#vlanid").val() ));
		// for(var i=0;i<LanPort.length;i++)
		// {
		// 	if(LanPort[i].checked == "1")
		// 		docForm.appendChild(widget.createNewElem('BindIfname', "eth0" ));
		// }
		if( $("#Wan_SSID_checkbox1").is(":checked"))
		   bindethwl = "eth1";
		if( $("#Wan_SSID_checkbox2").is(":checked"))
			bindethwl = "eth2,"+bindethwl;
		if( $("#Wan_SSID_checkbox3").is(":checked"))
			bindethwl = "eth3,"+bindethwl;
		if( $("#Wan_SSID_checkbox4").is(":checked"))
			bindethwl = "eth4,"+bindethwl;
		if( $("#Wan_SSID_checkbox5").is(":checked"))
			bindethwl = "wl0,"+bindethwl;
		if( $("#Wan_SSID_checkbox6").is(":checked"))
			bindethwl = "wl1,"+bindethwl;
			docForm.appendChild(widget.createNewElem('BindIfname', bindethwl ));
		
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

function initStyle()
{
	$("#saveitv").on('click',function(){
		submitForm('',"saveitv");
	});
}

