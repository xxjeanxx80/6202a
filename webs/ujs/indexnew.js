/*
Step1. 在uajax文件夹中对应的HTML文件中 拼接JSON数据，用于获取设备中的实时值
拼接注意使用JSON的格,使用 {} 包括所有的内容，请参考 nm_wifi_json.html
*/

var errmsg = new Array();
errmsg[1] = _L_errmsg_1;
errmsg[2] = _L_errmsg_2;
errmsg[3] = _L_errmsg_3;
errmsg[4] = _L_errmsg_4;
errmsg[5] = _L_errmsg_5;
errmsg[6] = _L_errmsg_6;

//Step2. 根据现有值初始化页面各元素
function initPages(data)
{
    if (document.documentMode < 10) {
        alert("请将浏览器设置成IE8 以上!");
        return 0;
    }
	datas = data;
	//console.log(datas);
	if(localStorage.rmbPassword == "true")
	{
		if(window.sessionStorage.password == "undefined" || window.sessionStorage.password == undefined)
		{
			document.getElementsByClassName("indexnew_checkbox")[0].checked=true;
            document.getElementById("username").value = data.loginCfgList[0].UserUserName;
			document.getElementById("password").value = data.loginCfgList[0].UserPassword;
		}
		else{
			document.getElementsByClassName("indexnew_checkbox")[0].checked=true;
            document.getElementById("username").value = window.sessionStorage.username;
			document.getElementById("password").value = window.sessionStorage.password;
		}
	}
	else{
		document.getElementsByClassName("indexnew_checkbox")[0].checked=false;
        document.getElementById("username").value = "";
		document.getElementById("password").value = "";
	}
	if(datas.deviceInfoList[0].X_BROADCOM_COM_AutoDetectEnable == 1)
	{
		//self.location='gd_setroute.htm';
		$("#index").show();
	}
	else
	{
		$("#index").show();
	}
	
	if(datas.errCode[0] != 0)
	{
		document.getElementById('_L_indexnew_loginMsg').innerHTML = errmsg[datas.errCode[0]];
		$("#go").click();
        $("#_L_indexnew_loginMsg").show();
	}
	/*else
	{
		$("#_L_indexnew_loginMsg").hide();
	}
	*/
	if(datas.loginFlag[0] == 1 )
	{
		if(datas.errCode[0] != 0)
		{
			document.getElementById('_L_indexnew_loginMsg').innerHTML = errmsg[1];
			$("#_L_indexnew_loginMsg").show();
		}else
		{
			$("#_L_indexnew_loginMsg").hide();
			// self.location='st_routeinfo.htm';
		}
	}
    username.value=datas.loginCfgList[0].UserUserName;
    username.disabled =true;
	function myBrowser(){
		var userAgent = navigator.userAgent; //取得浏览器的userAgent字符串
		var isOpera = userAgent.indexOf("Opera") > -1;
		if (isOpera) {
			return "Opera"
		}; //判断是否Opera浏览器
		if (userAgent.indexOf("Firefox") > -1) {
			return "FF";
		} //判断是否Firefox浏览器
		if (userAgent.indexOf("Chrome") > -1){
			return "Chrome";
		}
		if (userAgent.indexOf("Safari") > -1) {
			return "Safari";
		} //判断是否Safari浏览器
		if (userAgent.indexOf("compatible") > -1 && userAgent.indexOf("MSIE") > -1 && userAgent.indexOf(".NET4") > -1 && !isOpera) {
			return "IE";
		}; //判断是否IE浏览器
		if(userAgent.indexOf(".NET4")>-1)
		{
			return "IE";
		}//判断是否IE 11浏览器
	}
	//以下是调用上面的函数
	var mb = myBrowser();
	if ("IE" == mb) {
		// document.getElementById("password").style.marginLeft="130px";
	}
}

//Step3.校验参数合法性
function checkForm(formid, button_id)
{

	return true;
}

//Step4.拼Form
function createForm(formid, button_id)
{
    var username = $("#username").val();
	var password = $("#password").val();
	if(document.getElementsByClassName("indexnew_checkbox")[0].checked)
	{
		// var username = $("#username").val();
		window.sessionStorage.username =  username;
		window.sessionStorage.password = password;
		localStorage.rmbPassword = true;
	}
	else
	{
		localStorage.rmbPassword = false;
	}
	var b = new Base64();
	var passwordVal = "";
	var submitForm = document.getElementById(formid);
	submitForm.appendChild(widget.createNewElem('username', username));
	passwordVal = b.encode(password);
	submitForm.appendChild(widget.createNewElem('password', passwordVal));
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
    if(window.location.pathname == "/logout.htm")
    {
        window.location.pathname="/indexnew.htm";
    }
	display_Init();
	initPageParams();
	initStyle();
	transPage();
});



function initStyle()
{
	$("#docommit").on('click',function(){
		if ( checkForm() )
		{
			submitForm(NULL,NULL);
		}
	});

    $("#password").keydown(function (e) {
      var curKey = e.which;
      if (curKey == 13) {
			submitForm(NULL,NULL);
      }
    });

	$('#password').bind('input propertychange', function()
	{
		if ( $('#password').val().length )
		{
			$("#docancel").show();
		}
		else
		{
			$("#docancel").hide();
		}
	})


	$("#docancel").on('click',function(){
		$("#password").val("");
		$("#docancel").hide();
	});

    $('#showpassword').on('click', function () {
        showpasswordfun();
    });

}
function showpasswordfun(){
    var pic=$('#showpassword').attr('src').split('/');
    console.log(pic);
    var ttt = document.getElementById("password").value;
    if ( pic[ pic.length - 1 ] == "eye.png" )
    {
        $('#password2gshow').html('' +
            // '<input type="password" id="password2g" class="input_text1">' +
            // '<img src="../uimage/close-eye.png" id="showpassword" for="#password5sg">' +
            '<input type="password" name="password" id="password" >'+
       		 '<img src="../uimage/close-eye.png" id="showpassword" for="#password2sg">'+
            '');

		// $("#password").val(datas.loginCfgList[0].UserPassword);
        $('#showpassword').on('click', function () {
            showpasswordfun();
        });
    }
    else if ( pic[ pic.length - 1 ] == "close-eye.png" )
    {
        $('#password2gshow').html('' +
            '<input type="text" name="password" id="password">'+
            '<img src="../uimage/eye.png" id="showpassword" for="#password2sg">'+
            '');

		// $("#password").val(datas.loginCfgList[0].UserPassword);
        $('#showpassword').on('click', function () {
            showpasswordfun();
        });
    }
    $("#password").val(ttt);
}