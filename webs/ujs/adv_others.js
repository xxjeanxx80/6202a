/*
Step1. 在uajax文件夹中对应的HTML文件中 拼接JSON数据，用于获取设备中的实时值
拼接注意使用JSON的格,使用 {} 包括所有的内容，请参考 nm_wifi_json.html
*/

//Step2. 根据现有值初始化页面各元素
function ddnsListChange(val) {
	DDNSUsername_text.value = '';
	DDNSPassword_password.value = '';
	if (datas.DdnsIPListObjectItems[val]==undefined)
	{
		DDNSCfgEnabled_Value.checked = false;
	}
	else if(datas.DdnsIPListObjectItems[val].DDNSCfgEnabled == '1')
	{
        DDNSCfgEnabled_Value.checked = true;
	}
	else{
        DDNSCfgEnabled_Value.checked = false;
	}
    DDNSUsername_text.value = datas.DdnsIPListObjectItems[val].DDNSUsername;
    DDNSPassword_password.value = datas.DdnsIPListObjectItems[val].DDNSPassword;
    DDNSProvider_text.value=datas.DdnsIPListObjectItems[val].DDNSProvider;
    ServicePort_text.value=datas.DdnsIPListObjectItems[val].ServicePort;
    DDNSfullpath_text.value=datas.DdnsIPListObjectItems[val].fullPath;
}

function initPages(data)
{
	datas = data;
	console.log(datas);

//DDNS功能

    var n = 0;
    if(datas.DdnsIPListObjectItems[0].fullPath != "") {
        for (n = 0; n < datas.DdnsIPListObjectItems.length; n++) {
            document.getElementById("DDNSList_select").length = datas.DdnsIPListObjectItems.length;
            document.getElementById("DDNSList_select")[n].value = n;
            document.getElementById("DDNSList_select")[n].innerText = n + "_" + datas.DdnsIPListObjectItems[n].DDNSUsername;
        }
	document.getElementById("DDNSList_select").length = datas.DdnsIPListObjectItems.length+1;
	document.getElementById("DDNSList_select")[document.getElementById("DDNSList_select").length-1].value = document.getElementById("DDNSList_select").length-1;
	document.getElementById("DDNSList_select")[document.getElementById("DDNSList_select").length-1].innerText = "添加花生壳ddns账号";
    }

	 initSelect();

    if (datas.DdnsIPListObjectItems[0].DDNSCfgEnabled == '0') {
        DDNSCfgEnabled_Value.checked = false;
        // hideDdnsConfig(1);
    } else if (datas.DdnsIPListObjectItems[0].DDNSCfgEnabled == '1') {
        DDNSCfgEnabled_Value.checked = true;
        // hideDdnsConfig(0);
    }
        if(datas.DdnsIPListObjectItems.length > 0 && datas.DdnsIPListObjectItems[0].fullPath != "")
        {
            DDNSProvider_text.value=datas.DdnsIPListObjectItems[0].DDNSProvider;
            ServicePort_text.value=datas.DdnsIPListObjectItems[0].ServicePort;
            DDNSUsername_text.value=datas.DdnsIPListObjectItems[0].DDNSUsername;
            DDNSPassword_password.value=datas.DdnsIPListObjectItems[0].DDNSPassword;
			DDNSfullpath_text.value=datas.DdnsIPListObjectItems[0].fullPath;
        }

//ALG功能
	if ( datas.ALGAbility[0].H323Enable== '1' ) {
		$("#AlgH323Enabled")[0].checked = true;
	} else {
		$("#AlgH323Enabled")[0].checked = false;
	}
	if ( datas.ALGAbility[0].SIPEnable == '1' ) {
		$("#AlgSipEnabled")[0].checked = true;
	} else {
		$("#AlgSipEnabled")[0].checked = false;
	}
	if ( datas.ALGAbility[0].RTSPEnable == '1' ) {
		$("#AlgRtspEnabled")[0].checked = true;
	} else {
		$("#AlgRtspEnabled")[0].checked = false;
	}
	if ( datas.ALGAbility[0].IPSECEnable == '1' ) {
		$("#AlgIpsecEnabled")[0].checked = true;
	} else {
		$("#AlgIpsecEnabled")[0].checked = false;
	}
	if ( datas.ALGAbility[0].L2TPEnable == '1' ) {
		$("#AlgL2tpEnabled")[0].checked = true;
	} else {
		$("#AlgL2tpEnabled")[0].checked = false;
	}
	if ( datas.ALGAbility[0].FTPEnable == '1' ) {
		$("#AlgFtpEnabled")[0].checked = true;
	} else {
		$("#AlgFtpEnabled")[0].checked = false;
	}
	if ( datas.ALGAbility[0].PPTPEnable == '1' ) {
		$("#AlgPptpEnabled")[0].checked = true;
	} else {
		$("#AlgPptpEnabled")[0].checked = false;
	}

//2.4G 和5G加强，TWT功能
    if ( datas.WiFiRadio[0].Enhance == '1' ) {
        $("#enhance2g")[0].checked = true;
    } else {
        $("#enhance2g")[0].checked = false;
    }
    if ( datas.WiFiRadio[1].Enhance == '1' ) {
        $("#enhance5g")[0].checked = true;
    } else {
        $("#enhance5g")[0].checked = false;
    }
    if ( datas.WiFiRadio[0].TwtEnable == '1' ) {
        $("#twt2g")[0].checked = true;
    } else {
        $("#twt2g")[0].checked = false;
    }
    if ( datas.WiFiRadio[1].TwtEnable == '1' ) {
        $("#twt5g")[0].checked = true;
    } else {
        $("#twt5g")[0].checked = false;
    }
}

//Step3.校验参数合法性
function checkForm(formid,button_id)
{
	with(document.getElementById('cfgForm')) {
		if ("Btn_Submit_utton" == button_id) {
			if($("#DDNSCfgEnabled_Value")[0].checked)
			{
				if(datas.DdnsIPListObjectItems.length > 31){
					alert('添加账号上限为32个！');
					return 0;
				}					
				if ($("#DDNSProvider_text")[0].value.length == 0) {
					alert('请输入服务器名！');
					return 0;
				}
				if (isInvalidStr($("#DDNSProvider_text")[0].value)) {
					alert("服务器包含非法字符或者非法字符串!");
					return 0;
				}
				if (65535 < $("#ServicePort_text")[0].value || $("#ServicePort_text")[0].value < 1 || (isNumber($("#ServicePort_text")[0].value) == false)) {
					alert('请输入正确的端口号！');
					return 0;
				}
				if ($("#DDNSUsername_text")[0].value.length == 0) {
					alert('请输入用户名!');
					return 0;
				}
				if (isInvalidStr($("#DDNSUsername_text")[0].value)) {
					alert("用户名包含非法字符或者非法字符串!");
					return 0;
				}
				if ($("#DDNSPassword_password")[0].value.length == 0) {
					alert('请输入密码！');
					return 0;
				}
				if (isInvalidStr($("#DDNSPassword_password")[0].value)) {
					alert("密码包含非法字符或者非法字符串!");
					return 0;
				}
				/*
				if ($("#DDNSDomainName_text")[0].value.length == 0) {
					alert('请输入域名！');
					return;
				}
				if ($("#DDNSHostName_text")[0].value.length == 0) {
					alert('请输入主机名！');
					return;
				}
				*/
			}
		}
		return true;
	}
}

//Step4.拼Form
function createForm(formid,button_id)
{
	$('#'+formid ).empty();
	var docForm = document.getElementById(formid);
	var temp = "";
	with(document.getElementById('cfgForm')) {
		var docForm = widget.getNewSubmitForm("adv_others.htm");
		if ("startTest" == button_id) {

		}
		if ("Btn_Submit_utton" == button_id) {
		docForm.appendChild(widget.createNewElem('a', 'add'));
		docForm.appendChild(widget.createNewElem('x', "Device.DDNSConfiguration.1."));	
			
		var n = 0;
		if(datas.DdnsIPListObjectItems[0].fullPath != "") {
        for (n = 0; n < datas.DdnsIPListObjectItems.length; n++) {
			if(datas.DdnsIPListObjectItems[n].DDNSUsername == DDNSUsername_text.value)
			{
				docForm.innerHTML ="";
				docForm.appendChild(widget.createNewElem('a', 'set'));
				docForm.appendChild(widget.createNewElem('x', datas.DdnsIPListObjectItems[n].fullPath));
			}
		}
	}
            if($("#DDNSCfgEnabled_Value")[0].checked)
			{
				docForm.appendChild(widget.createNewElem('DDNSCfgEnabled', '1'));
			}
			else{
				docForm.appendChild(widget.createNewElem('DDNSCfgEnabled', '0'));
			}
            docForm.appendChild(widget.createNewElem('DDNSProvider', $("#DDNSProvider_text")[0].value));
            docForm.appendChild(widget.createNewElem('ServicePort', $("#ServicePort_text")[0].value));
            docForm.appendChild(widget.createNewElem('DDNSUsername', $("#DDNSUsername_text")[0].value));
            docForm.appendChild(widget.createNewElem('DDNSPassword', $("#DDNSPassword_password")[0].value));
		}

			if ("SaveApply_button" == button_id) {
				docForm.appendChild(widget.createNewElem('a', 'set'));
				docForm.appendChild(widget.createNewElem('x', "Device.DeviceInfo.ALGAbility."));
				if ($("#AlgH323Enabled")[0].checked)
					docForm.appendChild(widget.createNewElem('H323Enable', '1'));
				else
					docForm.appendChild(widget.createNewElem('H323Enable', '0'));

				if ($("#AlgSipEnabled")[0].checked)
					docForm.appendChild(widget.createNewElem('SIPEnable', '1'));
				else
					docForm.appendChild(widget.createNewElem('SIPEnable', '0'));

				if ($("#AlgRtspEnabled")[0].checked )
					docForm.appendChild(widget.createNewElem('RTSPEnable', '1'));
				else
					docForm.appendChild(widget.createNewElem('RTSPEnable', '0'));

				if ($("#AlgIpsecEnabled")[0].checked)
					docForm.appendChild(widget.createNewElem('IPSECEnable', '1'));
				else
					docForm.appendChild(widget.createNewElem('IPSECEnable', '0'));

				if ($("#AlgL2tpEnabled")[0].checked)
					docForm.appendChild(widget.createNewElem('L2TPEnable', '1'));
				else
					docForm.appendChild(widget.createNewElem('L2TPEnable', '0'));

				if ($("#AlgFtpEnabled")[0].checked)
					docForm.appendChild(widget.createNewElem('FTPEnable', '1'));
				else
					docForm.appendChild(widget.createNewElem('FTPEnable', '0'));

				if ($("#AlgPptpEnabled")[0].checked)
					docForm.appendChild(widget.createNewElem('PPTPEnable', '1'));
				else
					docForm.appendChild(widget.createNewElem('PPTPEnable', '0'));
			}

        if ("SaveApply1_button" == button_id) {
            docForm.appendChild(widget.createNewElem('a', 'set'));
            docForm.appendChild(widget.createNewElem('x', "Device.WiFi.Radio.1."));
            if ($("#enhance2g")[0].checked) {
                docForm.appendChild(widget.createNewElem('Enhance', '1'));
            }
            else{
                docForm.appendChild(widget.createNewElem('Enhance', '0'));
			}
            if ($("#twt2g")[0].checked) {
                docForm.appendChild(widget.createNewElem('TwtEnable', '1'));
            }
            else{
                docForm.appendChild(widget.createNewElem('TwtEnable', '0'));
            }
            docForm.appendChild(widget.createNewElem('a', 'set'));
            docForm.appendChild(widget.createNewElem('x', "Device.WiFi.Radio.2."));
            if ($("#enhance5g")[0].checked) {
                docForm.appendChild(widget.createNewElem('Enhance', '1'));
            }
            else{
                docForm.appendChild(widget.createNewElem('Enhance', '0'));
            }
            if ($("#twt5g")[0].checked) {
                docForm.appendChild(widget.createNewElem('TwtEnable', '1'));
            }
            else{
                docForm.appendChild(widget.createNewElem('TwtEnable', '0'));
            }
        }
		document.body.appendChild(docForm);
		docForm.submit();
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

function initStyle()
{
	$("#b_test").on('click',function(){
		// submitForm('',"startTest");
		$("#a_test").click()
	});
	$("#saveipAddr").on('click',function(){
		submitForm('',"saveipAddr");
	});
	$("#Btn_Submit_utton").on('click',function(){
		submitForm('',"Btn_Submit_utton");
	});
	$("#SaveApply_button").on('click',function(){
		submitForm('',"SaveApply_button");
	});
    $("#SaveApply1_button").on('click',function(){
        submitForm('',"SaveApply1_button");
    });
}

function btnDel(lst) {
	if (lst !="") {
		var docForm = widget.getNewSubmitForm("adv_others.htm");
		docForm.appendChild(widget.createNewElem('a', 'del'));
		docForm.appendChild(widget.createNewElem('x', lst.parentNode.parentNode.cells[3].innerText ));
		document.body.appendChild(docForm);
		docForm.submit();
	}
}
//取消
function btnDelete(lst) {
	if (lst !="") {
		var docForm = widget.getNewSubmitForm("adv_others.htm");
		docForm.appendChild(widget.createNewElem('a', 'del'));
		docForm.appendChild(widget.createNewElem('x', lst.parentNode.parentNode.parentNode.rows[6].cells[1].children[0].value ));
		document.body.appendChild(docForm);
		docForm.submit();
	}
}