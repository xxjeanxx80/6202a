
var _L_alert_autofill_1 = '请选择其他IP地址！';
var _L_alert_autofill_2 = '起始地址不能和结束地址相同！';

var _L_alert_ip_addr_1 = ' IP地址: "';
var _L_alert_ip_addr_2 = '" 是无效的ip地址.';
var _L_alert_netmask_1 = '子网掩码 "';
var _L_alert_netmask_2 = '" 是无效的子网掩码.';
var _L_alert_start_ipaddr_1 = '起始IP地址 "';
var _L_alert_start_ipaddr_2 = '" 是无效的ip地址.';
var _L_alert_end_ipaddr_1 = '终止IP地址 "';
var _L_alert_end_ipaddr_2 = '" 是无效的ip地址.';
var _L_alert_endipaddr_lessthan_startipaddr = '终止IP地址不能小于起始IP地址.';
var _L_alert_start_end_not_in_same_subnet_1 = '" 和终止IP地址"';
var _L_alert_start_end_not_in_same_subnet_2 = '" 不在同一个子网.';
var _L_alert_bridge_forbidden = '连接模式为桥接时不能修改LAN侧IP地址';
var _L_alert_bridge_route_diff = '连接模式为路由时LAN侧IP地址不能和WAN连接地址在同一网段';


var wanList=[];
/*
Step1. 在uajax文件夹中对应的HTML文件中 拼接JSON数据，用于获取设备中的实时值
拼接注意使用JSON的格,使用 {} 包括所有的内容，请参考 nm_wifi_json.html
*/

//Step2. 根据现有值初始化页面各元素
function initPages(data)
{
	datas = data;
	console.log(datas);
    if(data.region == "SiChuan" || data.region == "FuJian" || data.region == "ShangHai" || data.region == "ChongQing" || data.region == "GanSu")
	{
		document.getElementsByClassName("normal nm_itv")[0].parentElement.parentElement.style.display="";
    }
    else
    {
        document.getElementsByClassName("normal nm_itv")[0].parentElement.parentElement.style.display="none";
    }
	
	//IPv4 
	$("#lanIpAddress").val( data.ipcfg[0].IPAddress );
	$("#lanMask").val( data.ipcfg[0].SubnetMask );	
	setCheckBoxValue("enableDHCP", data.dhcpCfg.Enable );
	//
	$("#dhcpstart").val( data.dhcpCfg.MinAddress );
	$("#dhcpend").val( data.dhcpCfg.MaxAddress );
	$("#dhcpMask").val(  data.dhcpCfg.SubnetMask  ) ;
    $("#dhcpDnsServer").val(  data.dhcpCfg.DNSServers  ) ;
    $("#dhcpLeaseTime").val(  data.dhcpCfg.LeaseTime  ) ;

	//IPv6
	//enableDHCPv6
	setCheckBoxValue("enableDHCPv6", datas.Ipv6LanInfo[0].enblDhcp6s );
	$("#MinAddress").val(datas.Ipv6LanInfo[0].ipv6IntfIDStart);
	$("#MaxAddress").val(datas.Ipv6LanInfo[0].ipv6IntfIDEnd );
    $("#leasedTimev6").val(datas.Ipv6LanInfo[0].dhcp6LeasedTime );

	if(data.Ipv6LanInfo[0].enblDhcp6sStateful == 1)
	{		//stateful
		$("#ipv6AddressMode").val("stateful"); 
	}
	else
	{
		$("#ipv6AddressMode").val("stateless");
	}
	if(data.Ipv6LanInfo[0].dns6Type == "HGWProxy")
	{
		$("#DNSv6").val("HGWProxy"); 
	}
	if(data.Ipv6LanInfo[0].dns6Type== "Static")
	{
		$("#DNSv6").val("Static"); 
		$("#dns1v6").val("Static"); 
		$("#dns2v6").val("Static"); 
	}
	if(data.Ipv6LanInfo[0].dns6Type == "WANConnection")
	{
		$("#DNSv6").val("WANConnection"); 
	}
	if(data.Ipv6LanInfo[0].prefixtype == "Static")
	{
		$("#LanPrefix").val("Static"); 
		$("#prefix").val(data.Ipv6LanInfo[0].ipv6UlaPrefix);
	}
	else{
		$("#LanPrefix").val("WANConnection"); 
	}

	showDHCP();
	getWanlist();
	DNSv6ModeChange();
	LanPrefixChange();
	showreServedIp();
	initStyle();
}

//Step3.校验参数合法性
function checkForm(formid,button_id)
{
	if ( "saveLan4" == button_id )
	{
		var invalidPara=false;

		if(!valid.isValidIpAddress($("#lanIpAddress").val()) 
		|| ($("#lanIpAddress").val().split(".")[3] == "0" || $("#lanIpAddress").val().split(".")[3] == "255"))
		{
			$("#lanIpAddress").focus();
			alert(_L_alert_ip_addr_1 + $("#lanIpAddress").val() + _L_alert_ip_addr_2);
			return false;
		}
				
		if(!valid.isValidSubnetMask($("#lanMask").val()))
		{
			$("#lanMask").focus();
			alert(_L_alert_netmask_1 + $("#lanMask").val() + _L_alert_netmask_2);
			return false;
		}
        if($("#dhcpLeaseTime").val() == ""){
            alert('LeaseTime is null.');
            return false;
        }

		if(isNaN($("#dhcpLeaseTime").val()) == true){
			alert('LeaseTime ' + $("#dhcpLeaseTime").val() + ' is invalid.');
			return false;
		}

		else if(parseInt($("#dhcpLeaseTime").val()) < -1 || parseInt($("#dhcpLeaseTime").val()) > 2147483647){
			alert('LeaseTime ' + $("#dhcpLeaseTime").val() + ' is not in range[-1 ~ 2147483647].');
			return false;
		}
        if(!valid.isValidIpAddress($("#dhcpDnsServer").val()))
        {
            $("#dhcpDnsServer").focus();
            alert($("#dhcpDnsServer").val() + "是无效的dns服务器地址.");
            return false;
        }

		if(!valid.isValidIpAddress($("#dhcpstart").val()))
		{
			$("#dhcpstart").focus();
			alert(_L_alert_start_ipaddr_1 + $("#dhcpstart").val() + _L_alert_start_ipaddr_2);
			return false;
		}
		
		else if(!valid.isValidIpAddress($("#dhcpend").val()))
		{
			$("#dhcpend").focus();
			alert(_L_alert_end_ipaddr_1 + $("#dhcpend").val() + _L_alert_end_ipaddr_2);
			return false;
		}
		else if(ip2long($("#dhcpend").val()) < ip2long($("#dhcpstart").val()))
		{
			$("#dhcpend").focus();
			alert(_L_alert_endipaddr_lessthan_startipaddr);
			return false;
		}
		else if(!valid.isValidSubnetMask($("#dhcpMask").val()))
		{
			$("#dhcpMask").focus();
			alert(_L_alert_netmask_1 + $("#dhcpMask").val() + _L_alert_netmask_2);
			return false;
		}
		else if(!valid.isSameSubNet($("#dhcpstart").val(), $("#dhcpMask").val(), $("#dhcpend").val(), $("#dhcpMask").val()))
		{
			alert(_L_alert_start_ipaddr_1 + $("#dhcpstart").val() + _L_alert_start_end_not_in_same_subnet_1 + $("#dhcpend").val() + _L_alert_start_end_not_in_same_subnet_2);
			return false;
		}
		
		if($("#lanIpAddress").val() != datas.ipcfg[0].IPAddress
		|| $("#lanMask").val() != datas.ipcfg[0].SubnetMask)
		{
			/*if (isExistsEnableBridge() == true)	// bridge mode
			{
				alert(_L_alert_bridge_forbidden);
				return false;
			}
			else	// router mode*/
			{
				var i=0, j=0;
				var wanip="", wannetmask="";
				for( i = 0 ; i < datas.wanList.length ; i ++)
				{
					for(j = 0 ; j < datas.ipcfg.length; j ++)
					{
						if(datas.wanList[i].X_BROADCOM_COM_Upstream == 1 && datas.wanList[i].Status == "Up" && 
							datas.ipcfg[j].fullPath.indexOf(datas.wanList[i].fullPath) != -1 && 
							datas.ipcfg[j].Enable == 1 && datas.ipcfg[j].Status == "Enabled")
						{
							wanip = datas.ipcfg[j].IPAddress;
							wannetmask = datas.ipcfg[j].SubnetMask;
							break;
						}
					}
				}
				if (wanip != "" && wannetmask != "")
				{
					if (isSameIPSegment($("#lanIpAddress").val(), $("#lanMask").val(), wanip, wannetmask) == true)
					{
						alert(_L_alert_bridge_route_diff);
						return false;
					}
				}
			}
		}
		
		/*if($("#lanIpAddress").val() != datas.ipcfg[0].IPAddress
		|| $("#lanMask").val() != datas.ipcfg[0].SubnetMask)
		{
			if (confirm(_L_alert_ipconfig_confirm))
			{
				reboot = 1;
			}
			else
			{
				reboot = 0;
			}
		}*/
		return true;

	}
	if ( "saveLan6" == button_id )
	{
        if($("#leasedTimev6").val() == ""){
            alert('LeaseTime is null.');
            return false;
        }
        if(isNaN($("#leasedTimev6").val()) == true){
            alert('LeaseTime ' + $("#leasedTimev6").val() + ' is invalid.');
            return false;
        }

        else if(parseInt($("#leasedTimev6").val()) < -1 || parseInt($("#leasedTimev6").val()) > 2147483647){
            alert('LeaseTime ' + $("#leasedTimev6").val() + ' is not in range[-1 ~ 2147483647].');
            return false;
        }
	}
	return true;
}

//Step4.拼Form
function createForm(formid,button_id)
{
	var docForm = document.getElementById(formid);
	var temp = "";
	if ( "saveLan4" == button_id )
	{
		docForm.appendChild(widget.createNewElem('a', 'set'));
		docForm.appendChild(widget.createNewElem('x', datas.dhcpCfg.fullPath));
		docForm.appendChild(widget.createNewElem('Enable', $("#enableDHCP").is(":checked")?"1":"0" ));
		docForm.appendChild(widget.createNewElem('MinAddress', $("#dhcpstart").val() ));
		docForm.appendChild(widget.createNewElem('MaxAddress', $("#dhcpend").val() ));
		docForm.appendChild(widget.createNewElem('SubnetMask', $("#dhcpMask").val()   ));
		docForm.appendChild(widget.createNewElem('IPRouters', $("#lanIpAddress").val()   ));
		docForm.appendChild(widget.createNewElem('DNSServers', $("#dhcpDnsServer").val()   ));
		docForm.appendChild(widget.createNewElem('LeaseTime', $("#dhcpLeaseTime").val()   ));
		

		docForm.appendChild(widget.createNewElem('a', 'set'));
		docForm.appendChild(widget.createNewElem('x', datas.ipcfg[0].fullPath));
		docForm.appendChild(widget.createNewElem('IPAddress', $("#lanIpAddress").val()   ));
		docForm.appendChild(widget.createNewElem('SubnetMask', $("#lanMask").val()   ));
	}
	else if ( "saveLan6" == button_id )
	{
		docForm.appendChild(widget.createNewElem('a', 'set'));
		docForm.appendChild(widget.createNewElem('x', "Device.Ipv6LanInfo."));
		if($("#enableDHCPv6").is(":checked"))
		{
			docForm.appendChild(widget.createNewElem('enblDhcp6s',  "1" ));
			docForm.appendChild(widget.createNewElem('ipv6IntfIDStart',  $("#MinAddress").val() ));
			docForm.appendChild(widget.createNewElem('ipv6IntfIDEnd',  $("#MaxAddress").val() ));
			docForm.appendChild(widget.createNewElem('dhcp6LeasedTime',  $("#leasedTimev6").val() ));

		}
		else{
			docForm.appendChild(widget.createNewElem('enblDhcp6s',  "0" ));
		}
		if(ipv6AddressMode.value == "stateless")
		{
			docForm.appendChild(widget.createNewElem('enblDhcp6sStateful', "0" ));
		}
		else {
			docForm.appendChild(widget.createNewElem('enblDhcp6sStateful', "1" ));
		}
		if(DNSv6.value == "HGWProxy")
		{
			docForm.appendChild(widget.createNewElem('dns6Type', "HGWProxy" ));
		}
		if(DNSv6.value == "Static")
		{
			docForm.appendChild(widget.createNewElem('dns6Type', "Static" ));
			docForm.appendChild(widget.createNewElem('dns6Pri', dns1v6.value ));
			docForm.appendChild(widget.createNewElem('dns6Sec', dns2v6.value ));
		}
		if(DNSv6.value == "WANConnection")
		{
			docForm.appendChild(widget.createNewElem('dns6Type', "WANConnection" ));
		}
		if(LanPrefix.value == "Static")
		{
			docForm.appendChild(widget.createNewElem('prefixtype', "Static"));
			docForm.appendChild(widget.createNewElem('ipv6UlaPrefix', prefix.value));
		}
		else{
			docForm.appendChild(widget.createNewElem('prefixtype', "WANConnection"));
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

function showDHCP()
{
	if ( $('#enableDHCP').is(":checked") )
	{
		$(".dhcpcfg").show();
	}
	else
	{
		$(".dhcpcfg").hide();
	}
}
function showreServedIp(){
	var mactable = '';
	mactable += "<table id='maclist_table' style='width: 500px;margin-left: 65px;' class='table_comm table_tra' border='1' cellpadding='3' cellspacing='0'>\n";
	mactable += "<tr>\n";

	mactable += "<th id=MAC_table' width='40%'>MAC地址</th>\n";
	mactable += "<th id=IP_table' width='40%'>IP地址</th>\n";
	mactable += "<th width='20%'>删除</th>\n";
	mactable += "<tr>\n";

	if ( datas.ipAndmaclist.length == 1 && datas.ipAndmaclist[0].fullPath == "")
	{

	}
	else
	{
		for( var i = 0; i < datas.ipAndmaclist.length; i++)
		{
			mactable +="<tr>\n";
			mactable +="<td id='MacAddress" + (i + 1) + "_table' style='padding-left: 30px;'>" + datas.ipAndmaclist[i].Chaddr + "</td>\n";
			mactable +="<td id='IPAddress" + (i + 1) + "_table' style='padding-left: 45px;'>" + datas.ipAndmaclist[i].Yiaddr + "</td>\n";
			mactable +="<td><input type='checkbox' id='MacAddress" + (i + 1) + "_checkbox' name='select_td' style='margin-left: 38px;'/></td>\n";
			mactable +="</tr>\n";
		}
	}
	mactable +="</table>\n";
	document.getElementById('div_reservediplist_table').innerHTML = mactable;
}
function addReservedIP(){
	var docForm = widget.getNewSubmitForm("nm_lan.htm");

	with(document.getElementById('cfgForm')) {
		if( ReservedAddresses.value != '')
		{
			if ( valid.isValidIpAddress(ReservedAddresses.value) == false )
			{
				alert( "地址 " + ReservedAddresses.value +  "是无效的IP地址.");
				ReservedAddresses.value = "";
				ReservedAddresses.focus();
				return false;
			}
		}
		else
		{
			alert('请输入IP地址');
			ReservedAddresses.focus();
			return false;
		}

		if( Chaddr.value != '')
		{
			if ( valid.isValidMacAddress(Chaddr.value) == false )
			{
				alert('MAC地址“' + Chaddr.value + '” 是无效的。 例如：00:11:22:AA:BB:CC');
				Chaddr.value = "";
				Chaddr.focus();
				return false;
			}
		}
		else
		{
			alert('请输入MAC地址');
			Chaddr.focus();
			return false;
		}
	}

	docForm.appendChild(widget.createNewElem('a', 'add'));
	docForm.appendChild(widget.createNewElem('x', "Device.DHCPv4.Server.Pool.1.StaticAddress.1."));
	docForm.appendChild(widget.createNewElem('Enable', "1"));
	docForm.appendChild(widget.createNewElem('Chaddr', Chaddr.value));
	docForm.appendChild(widget.createNewElem('Yiaddr', ReservedAddresses.value));
	document.body.appendChild(docForm);
	docForm.submit();
}
function removeReservedIP(){
	var checkboxs = document.getElementsByName("select_td");

	var flag = 0;
	var count = 0;
	var j = 0;
	var docForm = widget.getNewSubmitForm("nm_lan.htm");
	docForm.appendChild(widget.createNewElem('a', 'del'));
	for ( var i = 0; i < checkboxs.length; i++)
	{
		if ( checkboxs[i].checked == true)
		{
			count = 0;
			for( j = 0; j < datas.ipAndmaclist.length; j++)
			{
				if(count == i)
					break;
				count++;
			}
			if(j < datas.ipAndmaclist.length )
			{
				docForm.appendChild(widget.createNewElem('x', datas.ipAndmaclist[j].fullPath));
				flag++;
			}
		}
	}

	if ( flag == 0)
	{
		alert('请选择需要删除的预留地址条目');
		return;
	}
	document.body.appendChild(docForm);
	docForm.submit();
}
function DNSv6ModeChange()
{
	if ( "HGWProxy" == $("#DNSv6").val() )
	{
		$(".staticDNSv6").hide();
		$(".wanInterfaceForDNS").hide();
	}
	else if ( "Static" == $("#DNSv6").val() )
	{
		$(".staticDNSv6").show();
		$(".wanInterfaceForDNS").hide();
		$("#dns1v6").val(datas.Ipv6LanInfo[0].dns6Pri);
		$("#dns2v6").val(datas.Ipv6LanInfo[0].dns6Sec);
	}
	else if ( "WANConnection" == $("#DNSv6").val() )
	{
		$(".staticDNSv6").hide();
		$(".wanInterfaceForDNS").show();

	}
}

function LanPrefixChange()
{
	if ( "WANConnection" == $("#LanPrefix").val() )
	{
		$(".staticPrefix").hide();
		$(".wanInterfaceForPrefix").show();
	}
	else if ( "Static" == $("#LanPrefix").val() )
	{
		$(".staticPrefix").show();
		$(".wanInterfaceForPrefix").hide();
	    $("#prefix").val(datas.Ipv6LanInfo[0].ipv6UlaPrefix);
	}
}



function initStyle()
{
	

	initSelect();
	
	$("#enableDHCP").on('click',function(){
		showDHCP();
	});

	$("#DNSv6").on("change",function(){
		DNSv6ModeChange();
	});

	$("#LanPrefix").on("change",function(){
		LanPrefixChange();
	});

	$("#saveLan4").on('click',function(){
		submitForm('','saveLan4');
	});
	

	$("#saveLan6").on('click',function(){
		submitForm('','saveLan6');
	});

	$("#lanIpAddress").on('blur',function(){
		if ( $("#lanIpAddress").val() == "" ||  !valid.isValidIpAddress( $("#lanIpAddress").val() )  )
		{
			return false;
		}
		var lanStart = parseInt( $("#dhcpstart").val().split(".")[3]);
		var lanEnd = parseInt( $("#dhcpend").val().split(".")[3]);
		var hostMum = parseInt($("#lanIpAddress").val().split(".")[3]);

		var str_arr = $("#lanIpAddress").val().split(".");
		var join_arr = [str_arr[0], str_arr[1], str_arr[2]];
		var require_str = join_arr.join(".");

		if( hostMum >= lanStart && hostMum < (lanEnd - 1))
			lanStart = hostMum + 1;
		
		else if( hostMum == (lanEnd - 1) || hostMum == lanEnd)
			alert(_L_alert_autofill_1);


		$("#dhcpstart").val( require_str + "." + lanStart );
		$("#dhcpend").val( require_str + "." + lanEnd );
	});


	$("#dhcpstart").on('blur',function(){
		if ( $("#dhcpstart").val() == "" ||  !valid.isValidIpAddress( $("#dhcpstart").val() )  )
		{
			return false;
		}
		var lanStart = parseInt( $("#dhcpstart").val().split(".")[3]);
		var lanEnd = parseInt( $("#dhcpend").val().split(".")[3]);
		var hostMum = parseInt($("#lanIpAddress").val().split(".")[3]);

		var str_arr = $("#lanIpAddress").val().split(".");
		var join_arr = [str_arr[0], str_arr[1], str_arr[2]];
		var require_str = join_arr.join(".");
		
		if( hostMum > lanStart)
			lanStart = hostMum + 1;

		else if( lanStart == lanEnd)
			alert(_L_alert_autofill_2);

		$("#dhcpstart").val( require_str + "." + lanStart );
		$("#dhcpend").val( require_str + "." + lanEnd );
	});


}



function getWanlist(to_id)
{
	$("#"+to_id).empty();

	$('<option value="none" selected="">无</option>').appendTo( $("#"+to_id) );
	for( var i = 0; i < wanList.length; i++)
	{
		with(wanList[i])
		{
			WanConnName = util.getWanConnName(i, X_CT_COM_ServiceList, 
				ConnectionType, X_BROADCOM_COM_VlanMuxID);

			if((X_CT_COM_ServiceList.search("INTERNET") != -1)
				&&(ConnectionType.search("Routed") != -1)
				&&(parseInt(X_CT_COM_IPMode) > 1))
			{
				$("<option value='" + fullPath + "'>" + WanConnName + "</option>").appendTo($("#"+to_id));
			}
		}
	}
}