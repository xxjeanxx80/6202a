
var timer,timer2;

/*
Step1. 在uajax文件夹中对应的HTML文件中 拼接JSON数据，用于获取设备中的实时值
拼接注意使用JSON的格,使用 {} 包括所有的内容，请参考 nm_wifi_json.html
*/

//Step2. 根据现有值初始化页面各元素
function initPages(data)
{
    // document.getElementsByClassName("content_tr")[0].innerHTML = "";
	datas = data;
	console.log(datas);

	//ajax定时获取上传下载速度
	//显示到upSpeed和downSpeed中
	
	$("#upSpeed").text(parseInt(Math.random()*100));
	$("#downSpeed").text(parseInt(Math.random()*100));
	$("#upUnit").text("Mbps");
	$("#downUnit").text("Mbps");

    //定时操作
        axisData = (new Date()).toLocaleTimeString().replace(/^\D*/, '');

        //var v_flow_u = 0;
        //var v_flow_d = 0;

        //for(var h=0;h<datas.EthernetInterfaceStats.length ;h++) {
         //   v_flow_u=v_flow_u+parseInt(datas.EthernetInterfaceStats[h].BytesSent);
         //   v_flow_d=v_flow_d+parseInt(datas.EthernetInterfaceStats[h].BytesReceived);
        //}
        //v_flow_u=v_flow_u/1024;//1024Byte(�ֽ�)=1KB
        //v_flow_d=v_flow_d/1024;

        //var down_total = v_flow_d;
        //var up_total = v_flow_u;
		var v_flow_u =0;
		var v_flow_d =0;
		if(datas.GetHostDownUpData[0]=="")
		{
			v_flow_u=0;
			v_flow_d=0;
		}
		else{
			v_flow_u=parseInt(datas.GetHostDownUpData[0].split("|")[1]);
			v_flow_d=parseInt(datas.GetHostDownUpData[0].split("|")[0]);
		}
	
        //upstream speed
        //var up_flow_unit_str = v_flow_u>1024 ? "MB":"KB";
		var up_flow_unit_str = v_flow_u>1073741824 ? "GB" : (v_flow_u>1048576 ? "MB":"KB");
		if(up_flow_unit_str == "GB")
		{
			var up_flow_val = v_flow_u/1073741824;
		}
        if(up_flow_unit_str == "MB")
        {
            var up_flow_val = v_flow_u/1048576;
        }
        if(up_flow_unit_str == "KB")
        {
            var up_flow_val = v_flow_u/1024;
        }
        $("#upstatus").html(_L_Menu2_Status_upstream_speed + " " + up_flow_val.toFixed(2) + up_flow_unit_str);

        //download speed
        //var down_flow_unit_str = v_flow_d>1024 ? "MB":"KB";
        var down_flow_unit_str = v_flow_d>1073741824 ? "GB" : (v_flow_d>1048576 ? "MB":"KB");
		if(down_flow_unit_str == "GB")
		{
			var down_flow_val = v_flow_d/1073741824;
		}
        if(down_flow_unit_str == "MB")
        {
            var down_flow_val = v_flow_d/1048576;
        }
        if(down_flow_unit_str == "KB")
        {
            var down_flow_val = v_flow_d/1024;
        }
        $("#downstatus").html(_L_Menu2_Status_downstream_speed + " " + down_flow_val.toFixed(2) + down_flow_unit_str);

        //5G ssid
        if(datas.WlanChan[1].Enable == '1')
        {
            $("#wlan_5g_enable").html("5G " + _L_Menu2_Status_wlan_enabled);
        }
        else
        {
            $("#wlan_5g_enable").html("<font color='red'>5G " + _L_Menu2_Status_wlan_disabled + '</font>');
        }

        //2.4G ssid
        if(datas.WlanChan[0].Enable == '1')
        {
            $("#wlan_2_4g_enable").html("2.4G " + _L_Menu2_Status_wlan_enabled);
        }
        else
        {
            $("#wlan_2_4g_enable").html("<font color='red'>2.4G " + _L_Menu2_Status_wlan_disabled + '</font>');
        }

        if(datas.wanInfo[0].ntwkPrtcl == "13")
        {
            $("#linktype").html("bridge");
            document.getElementById("ipaddr1").style.display="none";
            document.getElementById("gwaddr1").style.display="none";
            document.getElementById("dns1").style.display="none";
        }
        else{
            if(datas.ipv4AddressList.length >1)
            {
                $("#linktype").html(datas.ipv4AddressList[1].AddressingType);
                $("#ipaddr").html(datas.ipv4AddressList[1].IPAddress);
                $("#gwaddr").html(datas.routerIPv4ForwardingList[0].GatewayIPAddress);
                $("#dns").html(datas.dnsClientList[0].X_BROADCOM_COM_ActiveDnsServers);
            }
        }
        // initPageParams();

   //<----定时时间间隔，单位毫秒
	
}

//Step3.校验参数合法性
function checkForm(formid,button_id)
{
	
	return true;
}

//Step4.拼Form
function createForm(formid,button_id)
{
	var docForm = $('#'+formid).empty();
	var temp = "";
	if ( "speedTest" == button_id )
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
    initPages(datas);
	// initPageParams();
	initPageParams_();
	initStyle();	
	transPage();
    var u = navigator.userAgent;
    var isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
    var isAndroid = u.indexOf('Android') > -1 || u.indexOf('Adr') > -1;
    if(isiOS)
	{
		var win_width = $(window).width();
		if(win_width < 600){
            if($("body").height()){
				$("body").height(1200)
			}else{
				$("html").height(1200)
			}
			document.getElementById("topframe").style.width= '700px'
			document.getElementById("menu2").style.width = '700px';
			document.getElementsByClassName("content_out")[0].style.width='700px';

		}
	}
    
});	


function initStyle()
{
	$("#_L_st_networkinfo_testbandwidth").on('click',function(){
		$("#a_speedtest").click();		
	});

	$("#f_speedtest").on('click',function(){
		$("#a_speedtest").click();
		StartTest();
	});

	$("#stop_speedtest").on('click',function(){
		StopTimer();
	});

	$("#re_speedtest").on('click',function(){
		StartTest();
	});
	
}


function StartTest(){
	timer2 = setInterval(function(){
		submitForm('','speedTest');
	},3000);	
}

function StopTimer()
{
	console.log("stop timer")
	console.log(timer2)
	clearInterval(timer2);
}


/****表格拼接，用于参考 Start ***/

function initPageParams_()
{
	//初始化
    setInterval(function(){
        if ($('a[rel*=leanModal]').length)
        {
            $('a[rel*=leanModal]').leanModal({ top : 100, closeButton: ".modal_close" });
        }
        commonActions();
        doSubmit(filepath,content_type,"");
    },5100);//<----定时时间间隔，单位毫秒
}

/****表格拼接，用于参考 End ***/
