/*
Step1. 在uajax文件夹中对应的HTML文件中 拼接JSON数据，用于获取设备中的实时值
拼接注意使用JSON的格,使用 {} 包括所有的内容，请参考 nm_wifi_json.html
*/

var ssidIdx = 0;  //2.4 ssid idx
var ssidIdx_5G = 0; //5G ssid idx
var accessPointSecurityIdx = 0; 
var accessPointSecurityIdx_5G = 0; 
var str5G = "5GHz";
var str24G = "2.4GHz";

//Step2. 根据现有值初始化页面各元素
function initPages(data)
{
	datas = data;
	console.log(datas);
	initSsidIdx(); 
	initAccessPointIdex(ssidIdx , ssidIdx_5G);
}

//Step3.校验参数合法性
function checkForm(formid, button_id)
{

	return true;
}

//Step4.拼Form
function createForm(formid, button_id)
{
	var ssid5G = ""
	var passwordVal = "";
	var b = new Base64();
	var submitForm = document.getElementById(formid);
	submitForm.appendChild(widget.createNewElem('a', 'set'));
	submitForm.appendChild(widget.createNewElem('x', datas.wifiSSIDList[ssidIdx].fullPath));
	submitForm.appendChild(widget.createNewElem('SSID', ssid1.value));
	
	submitForm.appendChild(widget.createNewElem('a', 'set'));
	submitForm.appendChild(widget.createNewElem('x',  datas.accessPointSecurityList[accessPointSecurityIdx].fullPath));
	submitForm.appendChild(widget.createNewElem('WlAuthMode', "none"));
	submitForm.appendChild(widget.createNewElem('WlAuthAkm', "psk psk2 "));
	submitForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlWpaEncryption', "tkip+aes"));
	submitForm.appendChild(widget.createNewElem('KeyPassphrase', wlpassword.value));	
	
	
	submitForm.appendChild(widget.createNewElem('a', 'set'));
	submitForm.appendChild(widget.createNewElem('x', datas.wifiSSIDList[ssidIdx_5G].fullPath));
	ssid5G = ssid1.value + "-5G";
	submitForm.appendChild(widget.createNewElem('SSID', ssid5G));
	
	submitForm.appendChild(widget.createNewElem('a', 'set'));
	submitForm.appendChild(widget.createNewElem('x',  datas.accessPointSecurityList[accessPointSecurityIdx_5G].fullPath));
	submitForm.appendChild(widget.createNewElem('WlAuthMode', "none"));
	submitForm.appendChild(widget.createNewElem('WlAuthAkm', "psk psk2 "));
	submitForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlWpaEncryption', "tkip+aes"));
	submitForm.appendChild(widget.createNewElem('KeyPassphrase', wlpassword.value));
	
	
	if($("#gd_eqwifipassword_checkbox").is(":checked"))
	{
		passwordVal	= 	b.encode(wlpassword.value);
	}else
	{
		passwordVal = b.encode(password.value);
	}
	
	submitForm.appendChild(widget.createNewElem('a', 'set'));
	submitForm.appendChild(widget.createNewElem('x',  datas.loginCfgList[0].fullPath));
	submitForm.appendChild(widget.createNewElem('AdminPassword', passwordVal));
	
	
	submitForm.appendChild(widget.createNewElem('a', 'set'));
	submitForm.appendChild(widget.createNewElem('x',  datas.deviceInfoList[0].fullPath));
	submitForm.appendChild(widget.createNewElem('X_BROADCOM_COM_AutoDetectEnable', "0"));
	
	
	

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
});	


/* 初始化信息 */
function initSsidIdx()
{
	var i = 0, j = 0;
	var findSsidIdx5G = 0;
	var findSsidIdx = 0;
	
	for( i = 0; i < datas.wifiSSIDList.length; i ++ )
	{
		for( j = 0; j < datas.wifiRadioList.length; j ++ )
		{
			if(datas.wifiRadioList[j].fullPath.indexOf(datas.wifiSSIDList[i].LowerLayers) != -1)
			{
				if(datas.wifiRadioList[j].OperatingFrequencyBand == str5G
					&& findSsidIdx5G == 0)
				{
					findSsidIdx5G = 1;
					ssidIdx_5G = i;
					break;
				}
				if(datas.wifiRadioList[j].OperatingFrequencyBand == str24G
					&& findSsidIdx == 0)
				{
					findSsidIdx = 1;
					ssidIdx = i;
					break;
				}
			}

		}
		
		if(findSsidIdx5G == 1 && findSsidIdx == 1)
		{
			break;
		}
		
	}
	//alert("ssidIdx = " + ssidIdx + " ssidIdx_5G = " + ssidIdx_5G);
	
}

function initAccessPointIdex(ssidIdx , ssidIdx_5G)
{
	var findAccessPointSecurity = 0; 
	var findAccessPointSecurity_5G = 0; 
	var i = 0, k = 0;
	for( i = 0; i < datas.accessPointList.length; i ++ )
	{
		if(datas.wifiSSIDList[ssidIdx].fullPath.indexOf(datas.accessPointList[i].SSIDReference) != -1)
		{
			for ( k = 0; k <  datas.accessPointSecurityList.length; k ++ )
			{
				if(datas.accessPointSecurityList[k].fullPath.indexOf(datas.accessPointList[i].fullPath) != -1)
				{
					accessPointSecurityIdx = k; 
					findAccessPointSecurity = 1;
					break;
				}
			}
		}
		if(datas.wifiSSIDList[ssidIdx_5G].fullPath.indexOf(datas.accessPointList[i].SSIDReference) != -1)
		{
			for ( k = 0; k <  datas.accessPointSecurityList.length; k ++ )
			{
				if(datas.accessPointSecurityList[k].fullPath.indexOf(datas.accessPointList[i].fullPath) != -1)
				{
					accessPointSecurityIdx_5G = k; 
					findAccessPointSecurity_5G = 1;
					break;
				}
			}
		}
		
		
		if(findAccessPointSecurity_5G == 1 && findAccessPointSecurity == 1)
		{
			break;
		}
		
	}
	
	//alert("accessPointSecurityIdx_5G = " + accessPointSecurityIdx_5G + " accessPointSecurityIdx = " + accessPointSecurityIdx);
}

function initStyle()
{
	
	$("#_L_gd_setroute_docommit").on('click',function(){
		if ( checkForm() )
		{
			submitForm(NULL,NULL);
			self.location='gd_default.htm';
		}		
	});
	
	$("#gd_eqwifipassword_checkbox").on('click',function(){
		if($("#gd_eqwifipassword_checkbox").is(":checked"))
		{
			$("#password").attr("disabled","disabled");	
		}else
		{
			$("#password").removeAttr("disabled");
		}
	});

	$('#password').bind('input propertychange', function()
	{
		if ( $('#password').val().length )
		{
			$("#cancelpassword").show();
		}
		else
		{
			$("#cancelpassword").hide();
		}	  
	})


	$("#cancelpassword").on('click',function(){
		$("#password").val("");
		$("#cancelpassword").hide();
	});


	$('#username').bind('input propertychange', function()
	{
		if ( $('#username').val().length )
		{
			$("#cancelusername").show();
		}
		else
		{
			$("#cancelusername").hide();
		}	  
	})


	$("#cancelusername").on('click',function(){
		$("#username").val("");
		$("#cancelusername").hide();
	});

	$("#_L_gd_setroute_docommit1").on('click',function(){
		$("#setWifi").hide();
		$("#setRoute").show();
		//$("body").css("background-img","url('uimage/gd_route.png')  no-repeat")
	});
	


	$('#ssid1').bind('input propertychange', function()
	{
		if ( $('#ssid1').val().length )
		{
			$("#cancelssid").show();
		}
		else
		{
			$("#cancelssid").hide();
		}	  
	})


	$("#cancelssid").on('click',function(){
		$("#ssid1").val("");
		$("#cancelssid").hide();
	});


	$('#wlpassword').bind('input propertychange', function()
	{
		if ( $('#wlpassword').val().length )
		{
			$("#cancelpswd").show();
		}
		else
		{
			$("#cancelpswd").hide();
		}	  
	})


	$("#cancelpswd").on('click',function(){
		$("#wlpassword").val("");
		$("#cancelpswd").hide();
	});



}