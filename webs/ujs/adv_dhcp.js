/*
Step1. 在uajax文件夹中对应的HTML文件中 拼接JSON数据，用于获取设备中的实时值
拼接注意使用JSON的格,使用 {} 包括所有的内容，请参考 nm_wifi_json.html
*/

var devRawArray ;
var macList;
var devRawArray1 ;
var arpList;
var Wan_bridge_Enbale = 0;

//Step2. 根据现有值初始化页面各元素
function initPages(data)
{
	datas = data;
	devRawArray = data.devListStr.split("|");
	macList = [];
	devRawArray1 = data.devListStr1.split("|");
	arpList = [];
	Wan_bridge_Enbale = 0;


	for(var ipInterfaceNum = 0; ipInterfaceNum < data.ipInterfaceList.length;ipInterfaceNum++)
	{
		if(data.ipInterfaceList[ipInterfaceNum].Status == 'Up' && data.ipInterfaceList[ipInterfaceNum].X_BROADCOM_COM_BridgeService == 1)
		{
			for(var i = 0; i < data.bridgePortList.length; i++)
			{
				if(data.bridgePortList[i].fullPath.indexOf(data.ipInterfaceList[ipInterfaceNum].LowerLayers) != -1 && (data.bridgePortList[i].Status == "Up" || data.bridgePortList[i].Enable == 1))
				{
					Wan_bridge_Enbale = 1;
					break;
				}
			}
		}
		
		if (data.repeaterCfg.Enable == 1 && data.repeaterCfg.Status == 'Up')
		{
			Wan_bridge_Enbale = 1;
			break;
		}
		
		if (data.wifimeshCfg.Enable == 1 && data.wifimeshCfg.Status == 'Up' && data.wifimeshCfg.MeshFlag == 2)
		{
			Wan_bridge_Enbale = 1;
			break;
		}
	}
	//console.log(datas);
	if(Wan_bridge_Enbale == 0)
	{
		getDevList();
	}
	else if(Wan_bridge_Enbale == 1)
	{
	//	getbridgeDevList();
	}

	showStatic();
	initDelButton();
}


function showStatic()
{
	//console.log(datas.staticAddressList);
	$("#staticMac").empty();
	/*
	staticMac
	*/
	var s_index = 0;
	var devList = "";
	for (s_index = 0 ; s_index < datas.staticAddressList.length ; s_index++)
	{
		if (datas.staticAddressList[s_index].fullPath.length > 0 )
		{
			devList = '<tr class="table1tr" id="tr_mac_'+s_index+'">';
			//devList += '	<td class="wp25">AAAA</td>';
			devList += '<td class="wp25">'+ datas.staticAddressList[s_index].Yiaddr +'</td>';
			devList += '<td class="wp25" id="mac_'+s_index+'">'+ datas.staticAddressList[s_index].Chaddr  +'</td>';
			devList += '<td class="wp25 t_center"><input type="button" name="delmac" id="del_mac_'+s_index+'" class="button_white_tred" value="移除"></td>';
			devList += '</tr>';
			$(devList).appendTo($("#staticMac"));
		}
	}
}



//Step3.校验参数合法性
function checkForm(formid,button_id)
{
	console.log("checkForm:" + button_id)
	if ( "addDeviceManual" == button_id )
	{

		if( valid.isValidMacAddress( $("#macAddress").val() ) == false)
		{
			alert("无效的MAC地址");
			return false;
		}
		
		if(!valid.isValidIpAddress( $("#ipAddress").val() ) 
			|| ( $("#ipAddress").val().split(".")[3] == "0" || $("#ipAddress").val().split(".")[3] == "255"))
		{
			alert("无效的IP地址");
			return false;
		}
		
		for( var i = 0; i < datas.staticAddressList.length; i++)
		{
			if ( datas.staticAddressList[i].fullPath.length > 0 )
			{
				if(  $("#macAddress").val().toUpperCase().indexOf (datas.staticAddressList[i].Chaddr.toUpperCase()) != -1 )
				{
					alert("MAC地址已存在");
					return false;
				}
				if( $("#ipAddress").val() == datas.staticAddressList[i].Yiaddr)
				{
					alert("IP地址已存在");
					return false;
				}
			}			
		}		
		if(!valid.isSameSubNet($("#ipAddress").val(), datas.dhcpCfg.SubnetMask, datas.dhcpCfg.MaxAddress, datas.dhcpCfg.SubnetMask))
		{
			alert("IP地址与地址池IP非同一个子网");
			return false;
		}
	}
	return true;
}

//Step4.拼Form
function createForm(formid,button_id)
{
	$('#'+formid).empty();
	var docForm = document.getElementById(formid);
	var temp = "";
	console.log("createForm:  "+button_id)
	if ( "addDeviceAuto" == button_id )
	{
		console.log(".dev_list"+ $(".dev_list").length)
		for ( var idx = 0 ; idx < $(".dev_list").length ; idx++ )
		{
			if ( $('#select' + idx ).is(":checked") )
			{
				console.log($("#mac" + idx ).text());
				console.log($("#ip" + idx ).text());
				docForm.appendChild(widget.createNewElem('a', 'add' ));
				docForm.appendChild(widget.createNewElem('x', "Device.DHCPv4.Server.Pool.1.StaticAddress.1" ));
				docForm.appendChild(widget.createNewElem('Enable', '1' ));
				docForm.appendChild(widget.createNewElem('Chaddr', $("#mac" + idx ).text() ));
				docForm.appendChild(widget.createNewElem('Yiaddr', $("#ip" + idx).text() ));
			}
		}
	}
	else if ( "addDeviceManual" == button_id )
	{
		docForm.appendChild(widget.createNewElem('a', 'add' ));
		docForm.appendChild(widget.createNewElem('x', "Device.DHCPv4.Server.Pool.1.StaticAddress.1" ));
		docForm.appendChild(widget.createNewElem('Enable', '1' ));
		docForm.appendChild(widget.createNewElem('Chaddr', $("#macAddress").val() ));
		docForm.appendChild(widget.createNewElem('Yiaddr', $("#ipAddress").val() ));

	}
	else if ( button_id.indexOf("del_mac") != -1 )
	{
		var mac_td = button_id.split("_")[1]+"_"+ button_id.split("_")[2];
		console.log(mac_td)
		console.log( $("#"+mac_td).text() );
		delStaticAddress($("#"+mac_td).text(),docForm);
	}

	$("#lean_overlay").click();
}


function delStaticAddress(macaddr,docForm)
{
	console.log("delStaticAddress:"+macaddr)
	for (var idx = 0 ;idx < datas.staticAddressList.length ; idx++ )
	{
		console.log( macaddr.toUpperCase() )
			console.log(datas.staticAddressList[idx].Chaddr.toUpperCase())
		if ( macaddr.toUpperCase().indexOf (datas.staticAddressList[idx].Chaddr.toUpperCase()) != -1  )
		{
			
			docForm.appendChild(widget.createNewElem('a', 'del' ));
			docForm.appendChild(widget.createNewElem('x', datas.staticAddressList[idx].fullPath ));
		}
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


function initDelButton()
{
	$("[name='delmac']").on('click',function() { 
		submitForm('',this.id);
		//$("#tr_"+this.id.split("_")[1]).remove();		
	});
}
function initStyle()
{
	$("#b_addDeviceAuto").on('click',function() {  
		$("#a_addDeviceAuto").click();
	});

	$("#b_addDeviceManual").on('click',function() {  
		$("#a_addDeviceManual").click();
	});
	initDelButton();

	
	$("#addDeviceAuto").on('click',function() {  
		submitForm('','addDeviceAuto');	
	});

	$("#addDeviceManual").on('click',function() {  
		submitForm('','addDeviceManual');	
	});

}

function check_curent_arp(i,arpList)
{
		var temp_arpList;
		
		if(i+1 < devRawArray1.length - 1)
		{
			for(var j = i+1;j < devRawArray1.length - 1;j++){
				temp_arpList = devRawArray1[j].replace(/ {2,}/g, " ").split(" ");
				if (temp_arpList[3] == arpList[3] && arpList[5] == 'br0')
				{
					if(temp_arpList[6]>arpList[6])
						arpList = temp_arpList;
				}
			}	
		}
		return arpList;
}


function getDevList(){
	$("#deviceList").empty();
	var devList = "";
	//console.log(devRawArray)
	for(var i = 1;i < devRawArray.length - 1;i++){
		macList = devRawArray[i].replace(/ {2,}/g, " ").split(" ");
		//console.log(macList.length);
		if(macList[3] == "1"){
			continue;
		}

		var device_idx = 0;
		for(var j = 1;j <devRawArray1.length - 1;j++){
			arpList = devRawArray1[j].replace(/ {2,}/g, " ").split(" ");		
			if (macList[0] == arpList[3] && arpList[5] == 'br0')
			{
				var portno;
				arpList=check_curent_arp(j,arpList);
				//console.log("-------------"+parseInt(macList[1][3]));

				if(getLanHostTypeByMac(macList[0],datas.dhcpList,datas.dhcpnum)!= null){
					if(4 +(datas.band2_4IntfName == 'wl0'?1:0) - parseInt(macList[1][3]) != 0 )
					{
						var isdisabled = "";
						var isBind = "";
						for ( var s_idx = 0 ; s_idx < datas.staticAddressList.length ; s_idx++ )
						{
							console.log(datas.staticAddressList[s_idx])
							if (   datas.staticAddressList[s_idx].fullPath.length > 0 &&  macList[0].toUpperCase().indexOf ( datas.staticAddressList[s_idx].Chaddr.toUpperCase()) != -1  )
							{
								isdisabled = "disabled";
								isBind = "(已绑定)";
							}
						}
						devList = "<tr class='dev_list'>";
						devList += "<td class='dialog_td wp30' id='mac"+device_idx+"'>"+ macList[0] + isBind +"</td>"
						devList += "<td class='dialog_td wp30' id='ip"+device_idx+"'>"+ getLanHostIpByMac(macList[0],arpList[0],datas.dhcpList,datas.dhcpnum) +"</td>"
						devList += "<td class='dialog_td wp10 t_center'><input type='checkbox' id='select"+device_idx+"' name='selectDevice' "+isdisabled+"></td>";
						$(devList).appendTo($("#deviceList"));
						device_idx++;
					}
				}
			}
		}
    }    
    return devList;
}

function getbridgeDevList()
{
	$("#deviceList").empty();
	var devList = "";

	if(datas.associatedDeviceList[0].fullPath.length != 0)
	{
		for(var i = 0;i < datas.associatedDeviceList.length;i++)
		{
			if(datas.associatedDeviceList[i].Active == '1' && getLanHostIfNameByDevicepath(datas.associatedDeviceList[i].fullPath) != null)
			{
				var isdisabled = "";
				var isBind = "";
				for ( var s_idx = 0 ; s_idx < datas.staticAddressList.length ; s_idx++ )
				{
					if (   macList[0].toUpperCase().indexOf (datas.staticAddressList[s_idx].Chaddr.toUpperCase()) != -1  )
					{
						isdisabled = "disabled";
						isBind = "(已绑定)";
					}
				}
				devList = "<tr >";
				devList += "<td class='dialog_td wp30' id='mac_"+device_idx+"'>"+  datas.associatedDeviceList[i].MACAddress  + isBind +"</td>"
				devList += "<td class='dialog_td wp30' id='ip_"+device_idx+"'>"+  getLanHostIfNameByDevicepath(datas.associatedDeviceList[i].fullPath) +"</td>"
				devList += "<td class='dialog_td wp10 t_center'><input type='checkbox' id='select_"+device_idx+"' name='selectDevice'></td>";
				$(devList).appendTo($("#deviceList"));
				device_idx++;
			}
		}
	}
	console.log(devList)
	return devList;
}
