/*
Step1. 在uajax文件夹中对应的HTML文件中 拼接JSON数据，用于获取设备中的实时值
拼接注意使用JSON的格,使用 {} 包括所有的内容，请参考 nm_wifi_json.html
*/

//Step2. 根据现有值初始化页面各元素
var d_network = new ChartLine("network",_L_st_routeinfo_network_status);//网络状态
var d_cpu = new ChartPie("cpu",_L_st_routeinfo_CPU_status);//CPU状态
var d_flow = new ChartBar("flow",_L_st_routeinfo_flow_statistics);//流量状态
var d_mem = new ChartPie("mem",_L_st_routeinfo_memory_status);//内存状态
function initPages(data)
{

	axisData = (new Date()).toLocaleTimeString().replace(/^\D*/, '');
	//四张动态表参数赋值
	if(datas.WlanRepeater[0].Enable == 1)
	{
		var v_MaxBitRate = parseInt(datas.RePeaterRate[0]);
	}
	else
	{
		if(datas.EthernetInterfaceStats.length > 0)
		{
			for(var i=0;i<datas.EthernetInterface.length ;i++) {
				if (datas.EthernetInterface[i].Status == "Up") { //表明有网口已经连接上
					if (datas.EthernetInterface[i].Upstream == "1") { //表明该网口连接的上行wan口
						var v_MaxBitRate = parseInt(datas.EthernetInterface[i].MaxBitRate);
					}
				}
			}
		}
	}

	var v_cpu = parseInt(datas.cpuInfo[0].Usage );
	var v_mem = parseInt((datas.memInfo[0].Total - datas.memInfo[0].Free)/datas.memInfo[0].Total * 100 );
	var v_flow_u = 0;
	var v_flow_d = 0;

	// for(var h=0;h<datas.EthernetInterfaceStats.length ;h++) {
	// 	v_flow_u=v_flow_u+parseInt(datas.EthernetInterfaceStats[h].BytesSent);
	// 	v_flow_d=v_flow_d+parseInt(datas.EthernetInterfaceStats[h].BytesReceived);
	// }
	//if(datas.GetHostDownUpRate[0]=="")
	//{
	//	v_flow_u=0;
	//}
	//else
	//{
		// v_flow_u=parseInt(datas.GetHostDownUpRate[0].split("|")[1]);
		// v_flow_d=parseInt(datas.GetHostDownUpRate[0].split("|")[0]);
        //v_flow_u=0;
	//}

	// v_flow_u=v_flow_u/1024;//1024Byte(字节)=1KB
	// v_flow_d=v_flow_d/1024;
	
	//total upstream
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
	//if(datas.WanDownloadRate[0]=='')
	//{
	//	v_flow_d = 0;
	//}
	//else
	//{
	//	v_flow_d = datas.WanDownloadRate[0];
	//}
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
	down_flow_val = parseFloat(down_flow_val);
	down_flow_val = down_flow_val.toFixed(2);
	$("#downstatus").html(_L_Menu2_Status_downstream_speed + " " + down_flow_val + down_flow_unit_str);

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
	if(datas.WanDownloadRate[0]=='')
	{
		var v_network = 0;
	}
	else
	{
		var v_network = datas.WanDownloadRate[0];
	}
	//save max of download speed
	//if(v_network > down_max)
	//{
	var down_max = v_network;
	//}
	var down_max_unit_str = down_max>1024 ? "MB/s":"KB/s";
	if(down_max_unit_str == "MB/s")
	{
		var down_max_val = down_max/1024;
	}
	if(down_max_unit_str == "KB/s")
	{
		var down_max_val = down_max;
	}
	down_max_val = parseFloat(down_max_val);
	down_max_val = down_max_val.toFixed(2);
	$("#net_maxspeed").html(down_max_val + down_max_unit_str);

	//total upstream
	var up_total =0;
	var down_total =0;
	if(datas.GetHostDownUpData[0]=="")
	{
		up_total=0;
		down_total=0;
	}
	else{
		up_total=parseInt(datas.GetHostDownUpData[0].split("|")[1]);
		down_total=parseInt(datas.GetHostDownUpData[0].split("|")[0]);
	}

	var up_total_unit_str = up_total>1073741824 ? "GB" : (up_total>1048576 ? "MB":"KB");
	if(up_total_unit_str == "GB")
	{
		var up_total_val = up_total/1073741824;
	}
	if(up_total_unit_str == "MB")
	{
		var up_total_val = up_total/1048576;
	}
	if(up_total_unit_str == "KB")
	{
		var up_total_val = up_total/1024;
	}
	$("#flow_up").html(up_total_val.toFixed(2) + up_total_unit_str);


	//total downstream
	// var down_total_unit_str = down_total>1000000 ? "GBytes" : (down_total>1024 ? "MBytes":"KBytes");
	// var down_total_val = down_total>1000000000 ? down_total/1000000 : (down_total>1000000 ? down_total/1000:down_total);
	// $("#flow_down").html(down_total_val.toFixed(2) + down_total_unit_str);

	var down_total_unit_str = down_total>1073741824 ? "GB" : (down_total>1048576 ? "MB":"KB");
	if(down_total_unit_str == "GB")
	{
		var down_total_val = down_total/1073741824;
	}
	if(down_total_unit_str == "MB")
	{
		var down_total_val = down_total/1048576;
	}
	if(down_total_unit_str == "KB")
	{
		var down_total_val = down_total/1024;
	}
	$("#flow_down").html(down_total_val.toFixed(2) + down_total_unit_str);

	//push 值到队列
	var v_flow_u = v_flow_u/1024;
    var v_flow_d = v_flow_d/1024;
	d_network.pushValue(axisData,v_network);
	d_flow.pushValue(axisData,v_flow_u,v_flow_d);
	d_cpu.pushValue(axisData,v_cpu,(100-v_cpu));
	d_mem.pushValue(axisData,v_mem,(100-v_mem));

	$("#swversion").html(datas.deviceInfoList[0].SoftwareVersion);
    $("#haversion").html(datas.deviceInfoList[0].HardwareVersion);
	$("#sn").html(datas.deviceInfoList[0].SerialNumber);
	$("#deviceName").html(datas.deviceInfoList[0].ProductClass);
	$("#ip").html(datas.lanInfo[0].IPRouters);
	$("#f_swverion").html(datas.deviceInfoList[0].SoftwareVersion);
	$("#sdk").html("V1.4.1");
	$("#mac").html(datas.baseMac);

	$("#cpu_count").html(datas.cpuInfo[0].Cores);
	$("#cpu_freq").html(datas.cpuInfo[0].Frequency + ' Mhz');

    var memTotal = datas.memInfo[0].Total/1024; //MB
    if(memTotal > 128 && memTotal < 256)
        memTotal = 256;
    else if(memTotal > 256 && memTotal < 512)
        memTotal = 512;

    $("#mem_totle").html(memTotal + 'MB');

	$("#mem_type").html('DDR3');
	//$("#mem_feq").html('1GHz');
	if(v_MaxBitRate == undefined)
	{
		$("#net_bandwidth").html("");
	}
	else{
		$("#net_bandwidth").html(v_MaxBitRate + ' Mbps');
	}

	if(datas.GetHostDownUpData[0]=="")
	{
		$("#flow_point").html("0");
	}
	else{
		$("#flow_point").html(datas.GetHostDownUpData[0].split("|")[2]);
	}


}
function initPageParamsroute(datas){
	if ($('a[rel*=leanModal]').length)
	{
		$('a[rel*=leanModal]').leanModal({ top : 100, closeButton: ".modal_close" });
	}
	commonActions();

//	document.getElementsByClassName("content_tr")[0].innerHTML = "";
	//var down_max = 0;

	axisData = (new Date()).toLocaleTimeString().replace(/^\D*/, '');

	//初始化
	d_network.pushValue(axisData,0);
	d_flow.pushValue(axisData,0,0);
	d_cpu.pushValue(axisData,0,100);
	d_mem.pushValue(axisData,0,100);
}
//Step3.校验参数合法性
function checkForm(button_id)
{


	return true;
}

//Step4.拼Form
function createForm(button_id)
{
	var docForm = $('#cfgForm').empty();
	var temp = "";
	
    

}



//Step5 submitForm() ,定义在common.js中不需要重定。提交成功后返回的数据会自动调用initPages初始化页面





//以下部分不需要动
//PageOnload时调用
$(document).ready(function(){
	display_Init();
	initPageParamsroute(datas);
	initPages(datas);
	initPageParams_();//加载当前页面参数，initPageParams_非通用函数，通过initPageParams返回的datas对象值设置当前页面参数
	initStyle();

    var u = navigator.userAgent;
    var isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
	var isAndroid = u.indexOf('Android') > -1 || u.indexOf('Adr') > -1;
	if(isiOS)
	{
		var win_width = $(window).width();
		if(win_width < 600){
			document.getElementById("topframe").style.width= '700px'
			document.getElementById("menu2").style.width = '700px';
			document.getElementsByClassName("content_out")[0].style.width='700px';

		}
	}
	
});	

function initStyle()
{
}


/****表格拼接，用于参考 Start ***/
function initPageParams_()
{
	setInterval(function(){
		doSubmit(filepath,content_type,"");
	},8000);//<----定时时间间隔，单位毫秒
}


/****Chart初始化，用于参考 ENd ***/

/*************下面部分不用动***********************/
//折线图
function ChartLine(id,title)
{
	var myChart = echarts.init(document.getElementById(id));//基于准备好的dom，初始化echarts实例
	//指定图表的配置项和数据
	var optionLine = {		
		tooltip: {
			trigger: 'axis'//坐标轴触发，主要在柱状图，折线图等会使用类目轴的图表中使用
		},		
		calculable : true,
		//调整折线图的位置
		grid: {
			left: '3%',
			right: '4%',
			bottom: '3%',
			containLabel: true//grid 区域是否包含坐标轴的刻度标签
		},
		//grid 中的 x 轴
		xAxis: [{
			type: 'category',//坐标轴类型 category:类目轴，适用于离散的类目数据
			boundaryGap: true,//坐标轴两边留白策略 刻度只是作为分隔线，标签和数据点都会在两个刻度之间的带(band)中间
			data: (function() {
				var now = new Date();
				var res = [];
				var len = 16;//x轴的16个时间刻度
				while (len--) {
					//unshift() 方法可向数组的开头添加一个或更多元素，并返回新的长度
					//toLocaleTimeString:根据本地时间把 Date 对象的时间部分转换为字符串
					res.unshift(now.toLocaleTimeString().replace(/^\D*/, ''));
					now = new Date(now - 2000);//相隔2秒
				}
				return res;
			})()
		}],
		//grid 中的 y 轴
		yAxis: [{
			type: 'value',//数值轴，适用于连续数据
			axisLabel: {//坐标轴刻度标签的相关设置
				formatter: '{value}(KB)'//使用字符串模板，模板变量为刻度默认标签 {value}
			}
		}],
		//系列列表。每个系列通过 type 决定自己的图表类型
		series: [{
			name: _L_st_routeinfo_download_speed,//下载速度
			type: 'line',//type :line(折线统计图)
			smooth:true,//是否平滑曲线显示
			// itemStyle成为面积图的关键,折线拐点标志的样式
			itemStyle: {normal: {
				color:'#0099ff',
				areaStyle: {type: 'default'},
				lineStyle:{color:'#0099ff'}  
			}},
			areaStyle: {//实现蓝白渐变色
				normal: {
					color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
						offset: 0,
						color: 'rgb(0, 153, 255)'
					}, {
						offset: 1,
						color: 'rgb(255,255,255)'
					}])
				}
			},
			data: (function() {
				var res = [];
				var len = 0;
				while (len < 16) {
					res.push(null);
					len++;
				}
				return res;
			})()
		}]
	};
	
	this.pushValue = function(t,v){				
		var data0 = optionLine.series[0].data;
		data0.shift();//数组中移除数据
		data0.push(v);	//数组中添加数据
		optionLine.xAxis[0].data.shift();
		optionLine.xAxis[0].data.push(t);
		myChart.setOption(optionLine);// 使用刚指定的配置项和数据显示图表,数据为 optionLine
	};	
}
//柱形图
function ChartBar(id,title)
{
	var myChart = echarts.init(document.getElementById(id));
	var optionBar = {	
		color:['#3398DB','#ffcd43'],
		tooltip: {//提示框
			trigger: 'axis'
		},
		//图例组件  上传速度 ,下载速度
		legend: {
			data:[_L_st_routeinfo_upload_speed, _L_st_routeinfo_download_speed]
		},
		calculable : true,
		grid: {
			left: '3%',
			right: '4%',
			bottom: '3%',
			containLabel: true
		},
		xAxis: [{
			type: 'category',//坐标轴类型 category:类目轴，适用于离散的类目数据
			//boundaryGap: true,
			axisTick: {//坐标轴刻度相关设置
				alignWithLabel: true //保证刻度线和标签对齐
            },
			data: (function() {
				//x轴 时间相隔2秒
				var now = new Date();
				var res = [];
				var len = 16;
				while (len--) {
					res.unshift(now.toLocaleTimeString().replace(/^\D*/, ''));
					now = new Date(now - 2000);
				}
				return res;
			})()
		}],
		yAxis: [{
			type: 'value',
			axisLabel: {
				formatter: '{value}(KB)'
			}
		}],
		series: [{
			name: _L_st_routeinfo_upload_speed,//上传速度
			type: 'bar',//type :bar(柱状图)
			smooth:true,
			// itemStyle成为面积图的关键。
			
			itemStyle: {normal: {
				color:'#ffcd43',
				areaStyle: {type: 'default'},
				lineStyle:{color:'#ffcd43'}  
			}},
			areaStyle: {// 实现渐变色
				normal: {
					color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
						offset: 0,
						color: 'rgb(153, 0, 255)'
					}, {
						offset: 1,
						color: 'rgb(255,255,255)'
					}])
				}
			},
			data: (function() {
				var res = [];
				var len = 0;
				while (len < 16) {
					res.push(null);
					len++;
				}
				return res;
			})()
		},
		{
			name: _L_st_routeinfo_download_speed,//下载速度
			type: 'bar',
			smooth:true,
			// itemStyle成为面积图的关键。
			itemStyle: {normal: {
				color:'#0099ff',
				areaStyle: {type: 'default'},
				lineStyle:{color:'#0099ff'}  
			}},
			areaStyle: {// 实现紫白渐变色
				normal: {
					color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
						offset: 0,
						color: 'rgb(0, 153, 255)'
					}, {
						offset: 1,
						color: 'rgb(255,255,255)'
					}])
				}
			},
			data: (function() {
				var res = [];
				var len = 0;
				while (len < 16) {
					res.push(null);
					len++;
				}
				return res;
			})()
		},
		{
			name: '',//用于留空做间隔
			type: 'bar',
			smooth:true,
			// itemStyle成为面积图的关键。
			itemStyle: {normal: {
				color:'#0099ff',
				areaStyle: {type: 'default'},
				lineStyle:{color:'#0099ff'}  
			}},
			areaStyle: {// 实现紫白渐变
				normal: {
					color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
						offset: 0,
						color: 'rgb(0, 153, 255)'
					}, {
						offset: 1,
						color: 'rgb(255,255,255)'
					}])
				}
			},
			data: (function() {
				var res = [];
				var len = 0;
				while (len < 16) {
					res.push(null);
					len++;
				}
				return res;
			})()
		}]
	};
	
	this.pushValue = function(t,u,d){				
		var data0 = optionBar.series[0].data;
		var data1 = optionBar.series[1].data;
		data0.shift();
		data0.push(u);	
		data1.shift();
		data1.push(d);
		optionBar.xAxis[0].data.shift();
		optionBar.xAxis[0].data.push(t);
		myChart.setOption(optionBar);	
	};
}


//饼图
function ChartPie(id,title){
	var myChart = echarts.init(document.getElementById(id));
	option = {
		color:['#3398DB','#ffcd43'],
		tooltip: {
			trigger: 'item',
			formatter: "{a} <br/>{b}: {c} ({d}%)"
		},
		legend: {
			orient: 'vertical',
			x: 'left',
			data:[_L_st_routeinfo_used_already,_L_st_routeinfo_unused]
		},
		series: [
			{
				name:'',
				type:'pie',//type :pie(饼图)
				radius: ['60%', '90%'],
				avoidLabelOverlap: false,
				label: {
					normal: {
						show: false,
						position: 'center'
					},
					emphasis: {
						show: true,
						textStyle: {
							fontSize: '30',
							fontWeight: 'bold'
						}
					}
				},
				labelLine: {
					normal: {
						show: false
					}
				},
				data:[
					{value:0, name:_L_st_routeinfo_used_already},
					{value:0, name:_L_st_routeinfo_unused}
				]
			}
		]
	};
	
	this.pushValue = function(time,used,unused){
		var data0 = option.series[0].data[0];
		var data1 = option.series[0].data[1];
			data0.value = used;
			data1.value = unused;
			myChart.setOption(option);	
	}	
	myChart.setOption(option);
}

