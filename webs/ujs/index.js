/*
Step1. 在uajax文件夹中对应的HTML文件中 拼接JSON数据，用于获取设备中的实时值
拼接注意使用JSON的格,使用 {} 包括所有的内容，请参考 nm_wifi_json.html
*/

//Step2. 根据现有值初始化页面各元素
function initPages(data)
{
	datas = data;
	console.log(datas);
	if(datas.deviceInfoList[0].X_BROADCOM_COM_AutoDetectEnable == 1)
	{
		self.location='gd_setroute.htm';
	}else
	{
		$("#index").show();
	}
	
}

//Step3.校验参数合法性
function checkForm(button_id)
{


	return true;
}

//Step4.拼Form
function createForm(button_id)
{
	var docForm = $('#form').empty();
	var temp = "";
	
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



function initStyle()
{
	$("#docommit").on('click',function(){
		if ( checkForm() )
		{
			$("#form").submit();	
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

}
