/*
Step1. 在uajax文件夹中对应的HTML文件中 拼接JSON数据，用于获取设备中的实时值
拼接注意使用JSON的格,使用 {} 包括所有的内容，请参考 nm_wifi_json.html
*/

//Step2. 根据现有值初始化页面各元素
function initPages(data)
{
	datas = data;
	console.log(datas);
}

//Step3.校验参数合法性
function checkForm(formid,button_id)
{
	if ( "addDDNS" == button_id )
	{
	}
	
	return true;
}

//Step4.拼Form
function createForm(formid,button_id)
{
	var docForm = $('#'+formid).empty();
	var temp = "";  

	if ( "addDDNS" == button_id )
	{

	}
	else if ( "delDDNS" == button_id )
	{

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
});	

function showHelp()
{
	if($("#ddnsHelp").is(':hidden')){　
　　	$("#ddnsHelp").show();　
		$(".ddnsService").hide();
	}else{
		$("#ddnsHelp").hide();
		$(".ddnsService").show();
	}
}

function initWanList()
{
//	$("#wanList");
}

function initStyle()
{
	initWanList();
	initSelect();
	$("#ddns_help").on('click',function(){
		showHelp();	
	});
	$("#setDDNS").on('click',function(){
		showHelp();	
	});

	$("#b_setDDNS").on('click',function(){
		$("#a_setDDNS").click();
	});
	
	$("#addDDNS").on('click',function(){
		submitForm('',"addDDNS");	
	});

	$("#delDDNS").on('click',function(){
		submitForm('',"delDDNS");	
		$("#tr_ddns").remove();
		$("#b_setDDNS").show();
	});
};