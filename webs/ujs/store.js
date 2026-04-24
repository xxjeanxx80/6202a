/*
Step1. 在uajax文件夹中对应的HTML文件中 拼接JSON数据，用于获取设备中的实时值
拼接注意使用JSON的格,使用 {} 包括所有的内容，请参考 nm_wifi_json.html
*/

//Step2. 根据现有值初始化页面各元素
function initPages(data)
{
	datas = data;
	console.log(datas);
	initPageParams_();
}

//Step3.校验参数合法性
function checkForm(button_id)
{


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
}

/****表格拼接，用于参考 Start ***/
function initPageParams_()
{
//	var usbs = [{"name":"移动硬盘","totle":152000640,"media":25335033,"info":564562,"pic":4561211,"app":445444,"mail":4564500,"other":14563123},
//				{"name":"U盘","totle":152000640,"media":253033,"info":56466662,"pic":4541211,"app":945444,"mail":5556400,"other":12253123}];
	var usbs = datas.usbFiles;
	if (usbs.length == 0)
	{
		$("#devices_usb").hide();
		$("#devices_nodev").show();
		$("#usb_status").text(_L_store_attach_status_no);
		$("#usb_pic").hide();
	}
	else
	{
		$("#devices_usb").show();
		$("#devices_nodev").hide();
		var usb_dev = new Array();
		$("#usb_status").text(_L_store_attach_status_yes);
		$("#usb_pic").show();
		

		for(var i=0; i<usbs.length; i++ )
		{
			usb = usbs[i];
			var w_app =  parseInt( usb.app *100 / usb.total );
			var w_pic =  parseInt( usb.pic  *100 / usb.total );
			var w_info =  parseInt( usb.info  *100 / usb.total );
			var w_mail =  parseInt( usb.mail  *100 / usb.total );
			var w_media =  parseInt( usb.media *100  / usb.total );
			var w_other =  parseInt( usb.other *100  / usb.total );
			var w_unuse =  100 - w_app - w_pic - w_info - w_mail - w_media - w_other;

			usb_dev[i] = $( '<tr>'+
							'	<td class="wp10"><font id="st_routeinfo_dev_desc">'+usb.name+'</font></td>'+
							'	<td class="wp40">'+
							'		<div class=" m_device">'+
							'			<div class="left red" style="width:'+w_app+'%"></div>	'+					
							'			<div class="left orange" style="width:'+w_pic+'%"></div>'+
							'			<div class="left yellow" style="width:'+w_info+'%"></div>'+
							'			<div class="left green" style="width:'+w_mail+'%"></div>'+
							'			<div class="left blue" style="width:'+w_media+'%"></div>'+
							'			<div class="left purple" style="width:'+w_other+'%"></div>'+
							'			<div class="left gray" style="width:'+w_unuse+'%"></div>'+
							'		</div>'+
							'	</td>'+
							'	<td class="wp40">'+
							'		<div class="m_device types right">'+
							'				<span class="red square"></span><font>'+_L_store_application+'</font>'+
							'				<span class="orange square"></span><font>'+_L_store_pictures+'</font>'+
							'				<span class="yellow square"></span><font>'+_L_store_text+'</font>'+
							'				<span class="green square"></span><font>'+_L_store_mail+'</font>'+
							'				<span class="blue square"></span><font>'+_L_store_media+'</font>'+
							'				<span class="purple square"></span><font>'+_L_store_others+'</font>'+						
							'				<span class="gray square"></span><font>'+_L_store_not_used+'</font>'+				
							'		</div>'+
							'	</td>'+
							'</tr>');
			usb_dev[i].appendTo($("#devices_usb"));
		}
	}
	
}
/****表格拼接，用于参考 End ***/

