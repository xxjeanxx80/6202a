/*
Step1. 在uajax文件夹中对应的HTML文件中 拼接JSON数据，用于获取设备中的实时值
拼接注意使用JSON的格,使用 {} 包括所有的内容，请参考 nm_wifi_json.html
*/

//Step2. 根据现有值初始化页面各元素
var authmode1,authmode5;
var WlanChanidx;
var index2g = 0;
var index5g = 1;
var dataobj;
var phytype;
var phytype5g;
var iserror;

function getAuthmode(data,ssidIdx)
{
	var authmode;	
	if( data.WlanAuth[ssidIdx].WlWep == "enabled")
	{
		if( data.WlanAuth[ssidIdx].WlAuthMode == "none")
		{
			if( data. WlanAuth[ssidIdx].X_BROADCOM_COM_WlAuth == "0")
			{
				authmode='open';
			}
			else if( data.WlanAuth[ssidIdx].X_BROADCOM_COM_WlAuth == "1")
			{
				authmode='shared';
			}
			else if(  data.WlanAuth[ssidIdx].X_BROADCOM_COM_WlAuth == "3")
			{
				authmode='open_shared';
			}		
			//wep="enabled"
		}
		else
		{
			authmode='none';
			//wep="disabled";
		}
	}
	else if( data.WlanAuth[ssidIdx].WlAuthAkm == "psk ")
	{
		authmode='psk ';
	}
	else if( data.WlanAuth[ssidIdx].WlAuthAkm == "psk2 " ||  data.WlanAuth[ssidIdx].WlAuthAkm == "psk2 psk2ft")
	{
		authmode='psk2 ';
	}
	else if( data.WlanAuth[ssidIdx].WlAuthAkm == "psk psk2 " ||  data.WlanAuth[ssidIdx].WlAuthAkm == "psk psk2 psk2ft")
	{
		authmode='psk psk2 ';
	}
	else if( data.WlanAuth[ssidIdx].WlAuthAkm == "sae ")
	{
		authmode='sae ';
	}
	else
	{
		authmode='none';
	}
	return authmode;
}


function getBandwidth(data,freq)
{
	var band ; 
	var nbwcap;
	var Current_obss_coex;
	if (freq == "2g")
	{
		band = datas.WlanChan[index2g].SupportedChannelBandwidth;
		Current_obss_coex = data.WlanChan[index2g].X_BROADCOM_COM_WlObssCoex;
	}
	else if (freq == "5g")
	{
		band = datas.WlanChan[index5g].SupportedChannelBandwidth;
		Current_obss_coex = datas.WlanChan[index5g].X_BROADCOM_COM_WlObssCoex;
	}	
	if(band == "20MHz")
	{
		nbwcap=0;
	}
	else if(band == "40MHz" && Current_obss_coex == "0")
	{
		nbwcap=1;
	}
	else if(band == "40MHz" && Current_obss_coex == "1")
	{
		nbwcap=2;
	}
	// else if(band == "80MHz" && Current_obss_coex == "1")
	// {
	// 	nbwcap=3;
	// }
	else if(band == "80MHz")
	{
		nbwcap=3;
	}
	return nbwcap;
}


function setAuthMode( id,WlanChanidx,docForm)
{
	var wlAuthMode = $("#"+id).val() ;
	console.log(wlAuthMode);
	docForm.appendChild(widget.createNewElem('WlWep', "disabled"));
		
	if(wlAuthMode == "none")
	{
		docForm.appendChild(widget.createNewElem('WlAuthMode', "open" ));
		docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlAuth', "0"));
		docForm.appendChild(widget.createNewElem('WlAuthAkm', "open"));
	}
	else
	{
		docForm.appendChild(widget.createNewElem('WlAuthMode', "none"));
		if ( wlAuthMode == "psk psk2 " )
		{
			docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlWpaEncryption', "tkip+aes"));
		}
		else if ( wlAuthMode == "psk2 " )
		{
			docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlWpaEncryption', "tkip"));
		}
		else if ( wlAuthMode == "psk "  )
		{
			docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlWpaEncryption', "aes"));
		}		
		docForm.appendChild(widget.createNewElem('WlAuthAkm', wlAuthMode  ));
	}
}

function setBandWidth( bw_id ,channel_id,docForm)
{
	var nbandwidth,nbwlevel;
	var obss_coex = "0";
	
	if (  $("#"+bw_id).val() == "0" ) //20
	{
		nbandwidth='20MHz';
		nbwlevel='BelowControlChannel';
		
	}
	else if (  $("#"+bw_id).val() == "1" ) //40
	{
		nbandwidth='40MHz';
		var channel = $("#"+channel_id).val();
		console.log(channel)
		if ( "bandwidth2g" == bw_id)//2g
		{
			if( parseInt(channel) > 6 && parseInt(channel) != 0)
			{
				nbwlevel='AboveControlChannel';
			}
			else
			{
				nbwlevel='BelowControlChannel';
			}
			obss_coex = "0";
		}
		else
		{
			if ( parseInt( channel )%2  == 0 && parseInt( channel ) != 0)
			{
				nbwlevel='AboveControlChannel';
			}
			else
			{
				nbwlevel='BelowControlChannel';
			}
		}
	}
	else if (  $("#"+bw_id).val() == "2" ) //20/40/80
	{
		if ( "bandwidth2g" == bw_id)//2g
		{
			nbandwidth = '40MHz';
			if( parseInt(channel) > 6 && parseInt(channel) != 0)
			{
				nbwlevel='AboveControlChannel';
			}
			else
			{
				nbwlevel='BelowControlChannel';
			}
		}
		else//5g
		{
			nbandwidth='80MHz';
			nbwlevel='AboveControlChannel';
		}
		obss_coex = "1";
		nbwlevel='X_BROADCOM_COM_AboveCtrlChLU';
	}
	else if (  $("#"+bw_id).val() == "3" ) //80
	{
		nbandwidth='80MHz';
		nbwlevel='X_BROADCOM_COM_AboveCtrlChLU';
	}
	docForm.appendChild(widget.createNewElem('SupportedChannelBandwidth', nbandwidth  ));
	//docForm.appendChild(widget.createNewElem('OperatingChannelBandwidth', nbandwidth  ));
	docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlObssCoex', obss_coex  ));
	//docForm.appendChild(widget.createNewElem('ExtensionChannel', nbwlevel  ));

}

function change_bandwidth2g(elemId)
{
	document.getElementById("channel2g").options.length = 0;
	var ctlChannel_ID = $(channel2g);
	$("<option value='0'>"+"自动"+"</option>").appendTo(ctlChannel_ID);

	if(bandwidth2g.selectedIndex == "0")
	{
		$("<option value='1'>1</option>").appendTo(ctlChannel_ID);
		$("<option value='2'>2</option>").appendTo(ctlChannel_ID);
		$("<option value='3'>3</option>").appendTo(ctlChannel_ID);
		$("<option value='4'>4</option>").appendTo(ctlChannel_ID);
		$("<option value='5'>5</option>").appendTo(ctlChannel_ID);
		$("<option value='6'>6</option>").appendTo(ctlChannel_ID);
		$("<option value='7'>7</option>").appendTo(ctlChannel_ID);
		$("<option value='8'>8</option>").appendTo(ctlChannel_ID);
		$("<option value='9'>9</option>").appendTo(ctlChannel_ID);
		$("<option value='10'>10</option>").appendTo(ctlChannel_ID);
		$("<option value='11'>11</option>").appendTo(ctlChannel_ID);
		$("<option value='12'>12</option>").appendTo(ctlChannel_ID);
		$("<option value='13'>13</option>").appendTo(ctlChannel_ID);
	}
	if(bandwidth2g.selectedIndex == "1")
	{
		$("<option value='1'>1</option>").appendTo(ctlChannel_ID);
		$("<option value='2'>2</option>").appendTo(ctlChannel_ID);
		$("<option value='3'>3</option>").appendTo(ctlChannel_ID);
		$("<option value='4'>4</option>").appendTo(ctlChannel_ID);
		$("<option value='5'>5</option>").appendTo(ctlChannel_ID);
		$("<option value='6'>6</option>").appendTo(ctlChannel_ID);
		$("<option value='7'>7</option>").appendTo(ctlChannel_ID);
		$("<option value='8'>8</option>").appendTo(ctlChannel_ID);
		$("<option value='9'>9</option>").appendTo(ctlChannel_ID);
		$("<option value='10'>10</option>").appendTo(ctlChannel_ID);
		$("<option value='11'>11</option>").appendTo(ctlChannel_ID);
		$("<option value='12'>12</option>").appendTo(ctlChannel_ID);
		$("<option value='13'>13</option>").appendTo(ctlChannel_ID);
	}
	if(bandwidth2g.selectedIndex == "2")
	{
		$("<option value='1'>1</option>").appendTo(ctlChannel_ID);
		$("<option value='2'>2</option>").appendTo(ctlChannel_ID);
		$("<option value='3'>3</option>").appendTo(ctlChannel_ID);
		$("<option value='4'>4</option>").appendTo(ctlChannel_ID);
		$("<option value='5'>5</option>").appendTo(ctlChannel_ID);
		$("<option value='6'>6</option>").appendTo(ctlChannel_ID);
		$("<option value='7'>7</option>").appendTo(ctlChannel_ID);
		$("<option value='8'>8</option>").appendTo(ctlChannel_ID);
		$("<option value='9'>9</option>").appendTo(ctlChannel_ID);
		$("<option value='10'>10</option>").appendTo(ctlChannel_ID);
		$("<option value='11'>11</option>").appendTo(ctlChannel_ID);
		$("<option value='12'>12</option>").appendTo(ctlChannel_ID);
		$("<option value='13'>13</option>").appendTo(ctlChannel_ID);
	}
	initSelect();
}

function change_bandwidth5g(elemId)
{
	document.getElementById("channel5g").options.length = 0;
	var ctlChannel_ID = $(channel5g);
	$("<option value='0'>"+"自动"+"</option>").appendTo(ctlChannel_ID);

	if(bandwidth5g.selectedIndex == "0")
	{
		$("<option value='36'>36</option>").appendTo(ctlChannel_ID);
		$("<option value='40'>40</option>").appendTo(ctlChannel_ID);
		$("<option value='44'>44</option>").appendTo(ctlChannel_ID);
		$("<option value='48'>48</option>").appendTo(ctlChannel_ID);
		$("<option value='52'>52</option>").appendTo(ctlChannel_ID);
		$("<option value='56'>56</option>").appendTo(ctlChannel_ID);
		$("<option value='60'>60</option>").appendTo(ctlChannel_ID);
		$("<option value='64'>64</option>").appendTo(ctlChannel_ID);
		$("<option value='149'>149</option>").appendTo(ctlChannel_ID);
		$("<option value='153'>153</option>").appendTo(ctlChannel_ID);
		$("<option value='157'>157</option>").appendTo(ctlChannel_ID);
		$("<option value='161'>161</option>").appendTo(ctlChannel_ID);
		$("<option value='165'>165</option>").appendTo(ctlChannel_ID);
	}
	if(bandwidth5g.selectedIndex == "1")
	{
		$("<option value='36'>36</option>").appendTo(ctlChannel_ID);
		$("<option value='40'>40</option>").appendTo(ctlChannel_ID);
		$("<option value='44'>44</option>").appendTo(ctlChannel_ID);
		$("<option value='48'>48</option>").appendTo(ctlChannel_ID);
		$("<option value='52'>52</option>").appendTo(ctlChannel_ID);
		$("<option value='56'>56</option>").appendTo(ctlChannel_ID);
		$("<option value='60'>60</option>").appendTo(ctlChannel_ID);
		$("<option value='64'>64</option>").appendTo(ctlChannel_ID);
		$("<option value='149'>149</option>").appendTo(ctlChannel_ID);
		$("<option value='153'>153</option>").appendTo(ctlChannel_ID);
		$("<option value='157'>157</option>").appendTo(ctlChannel_ID);
		$("<option value='161'>161</option>").appendTo(ctlChannel_ID);
		$("<option value='165'>165</option>").appendTo(ctlChannel_ID);
	}
	if(bandwidth5g.selectedIndex == "2")
	{
		$("<option value='36'>36</option>").appendTo(ctlChannel_ID);
		$("<option value='40'>40</option>").appendTo(ctlChannel_ID);
		$("<option value='44'>44</option>").appendTo(ctlChannel_ID);
		$("<option value='48'>48</option>").appendTo(ctlChannel_ID);
		$("<option value='52'>52</option>").appendTo(ctlChannel_ID);
		$("<option value='56'>56</option>").appendTo(ctlChannel_ID);
		$("<option value='60'>60</option>").appendTo(ctlChannel_ID);
		$("<option value='64'>64</option>").appendTo(ctlChannel_ID);
		$("<option value='149'>149</option>").appendTo(ctlChannel_ID);
		$("<option value='153'>153</option>").appendTo(ctlChannel_ID);
		$("<option value='157'>157</option>").appendTo(ctlChannel_ID);
		$("<option value='161'>161</option>").appendTo(ctlChannel_ID);
	}
	initSelect();
}
function change_SSIDList2g(elemId){
	if(encryption2g.selectedIndex=="6")
	{
		showhide('jiami2gdiv', 0);
		showhide('jiami2gdiv1', 0);
	}
	if(encryption2g.selectedIndex=="0" || encryption2g.selectedIndex=="1")
	{
		showhide('jiami2gdiv', 1);
		showhide('jiami2gdiv1', 0);
		$("#jiami2g")[0].value="WEP";
		$("#jiami2g")[0].disabled=true;
	}
	if(encryption2g.selectedIndex=="5")
	{
		showhide('jiami2gdiv', 1);
		showhide('jiami2gdiv1', 0);
		$("#jiami2g")[0].value="AES";
		$("#jiami2g")[0].disabled=true;
	}
	if( encryption2g.selectedIndex=="2" || encryption2g.selectedIndex=="3" || encryption2g.selectedIndex=="4")
	{
		showhide('jiami2gdiv', 0);
		showhide('jiami2gdiv1', 1);
		jiami2g1.value =dataobj.WlanAuth[SSIDList.selectedIndex].X_BROADCOM_COM_WlWpaEncryption;
	}
	if(encryption2g.selectedIndex=="6")
	{
		showhide('jiami2gdiv', 0);
		showhide('jiami2gdiv1', 0);
	}
	initSelect();
}
function change_SSIDList5g(elemId){
	var ttt =SSIDList5G.selectedIndex + 4;
	if(encryption5g.selectedIndex=="6")
	{
		showhide('jiami5gdiv', 0);
		showhide('jiami5gdiv1', 0);
	}
		if(encryption5g.selectedIndex=="0" || encryption5g.selectedIndex=="1")
	{
		showhide('jiami5gdiv', 1);
		showhide('jiami5gdiv1', 0);
		$("#jiami5g")[0].value="WEP";
		$("#jiami5g")[0].disabled=true;
	}
	if(encryption5g.selectedIndex=="5")
	{
		showhide('jiami5gdiv', 1);
		showhide('jiami5gdiv1', 0);
		$("#jiami5g")[0].value="AES";
		$("#jiami5g")[0].disabled=true;
	}
	if(encryption5g.selectedIndex=="2" || encryption5g.selectedIndex=="3" || encryption5g.selectedIndex=="4")
	{
		showhide('jiami5gdiv', 0);
		showhide('jiami5gdiv1', 1);
		jiami5g1.value =dataobj.WlanAuth[ttt].X_BROADCOM_COM_WlWpaEncryption;
	}
	if(encryption5g.selectedIndex=="6")
	{
		showhide('jiami5gdiv', 0);
		showhide('jiami5gdiv1', 0);
	}
	initSelect();
}
function change_encryption2g(elemId){
	if(encryption2g.selectedIndex=="0" || encryption2g.selectedIndex=="1")
	{
		showhide('jiami2gdiv', 1);
		showhide('jiami2gdiv1', 0);
		$("#jiami2g")[0].value="WEP";
		$("#jiami2g")[0].disabled=true;
	}
	if(encryption2g.selectedIndex=="5")
	{
		showhide('jiami2gdiv', 1);
		showhide('jiami2gdiv1', 0);
		$("#jiami2g")[0].value="AES";
		$("#jiami2g")[0].disabled=true;
	}
	if( encryption2g.selectedIndex=="2" || encryption2g.selectedIndex=="3" || encryption2g.selectedIndex=="4")
	{
		showhide('jiami2gdiv', 0);
		showhide('jiami2gdiv1', 1);
	}
	if(encryption2g.selectedIndex=="6")
	{
		showhide('jiami2gdiv', 0);
		showhide('jiami2gdiv1', 0);
	}
}
function change_encryption5g(elemId){
	if(encryption5g.selectedIndex=="0" || encryption5g.selectedIndex=="1")
	{
		showhide('jiami5gdiv', 1);
		showhide('jiami5gdiv1', 0);
		$("#jiami5g")[0].value="WEP";
		$("#jiami5g")[0].disabled=true;
	}
	if(encryption5g.selectedIndex=="5")
	{
		showhide('jiami5gdiv', 1);
		showhide('jiami5gdiv1', 0);
		$("#jiami5g")[0].value="AES";
		$("#jiami5g")[0].disabled=true;
	}
	if(encryption5g.selectedIndex=="2" || encryption5g.selectedIndex=="3" || encryption5g.selectedIndex=="4")
	{
		showhide('jiami5gdiv', 0);
		showhide('jiami5gdiv1', 1);
	}
	if(encryption5g.selectedIndex=="6")
	{
		showhide('jiami5gdiv', 0);
		showhide('jiami5gdiv1', 0);
	}
}
function initPages(data)
{
	dataobj = data;
	console.log(data);
	if(data.region != "JiangXi"){
		document.getElementById("wuxianmanyou").style.display="none";
		document.getElementById("5manyoufz").style.display="none";
		document.getElementById("24manyoufz").style.display="none";
	}
	if(datas.Roaming.Enable == "1")
    {
        enablemanyou.checked = true;
    }
    else{
        enablemanyou.checked = false;
    }
    document.getElementById("enablemenxian2").value = datas.Roaming.LowRssi;
    document.getElementById("enablemenxian5").value =datas.Roaming.LowRssi5G;
	
	if(data.region == "SiChuan" || data.region == "FuJian" || data.region == "ShangHai" || data.region == "ChongQing" || data.region == "GanSu")
	{
		document.getElementsByClassName("normal nm_itv")[0].parentElement.parentElement.style.display="";
    }
    else
    {
        document.getElementsByClassName("normal nm_itv")[0].parentElement.parentElement.style.display="none";
    }
	if(data.WiFiSameSSID[0].SameSSID == "1")
	{
		enableSameSSID.checked = true;
	}
	else{
		enableSameSSID.checked = false;
	}
	if($("#channel2g")[0].length >1){
		;
	}
	else{
		genChannelOptions();
	}
	for ( var index = 0 ;index < data.WlanChan.length ; index++ )
	{
		if ( data.WlanChan[index].Name.indexOf("wl0") >-1 )
		{
			index2g = index;
		}
		else 
		{
			index5g = index;
		}
	}
	//add by wh 2020.1.7 屏蔽Wi-Fi双频合一
	//setCheckBoxValue("enable",data.WlanBandsteering.Enable);
	
	//checkDualEnable();
	$("#SSIDList").val("1");
	$("#SSIDList5G").val("5");

	//$("#ssid").val(data.WlanBaseCfg[index2g*4].SSID);
	$("#ssid1").val(data.WlanBaseCfg[index2g*4].SSID);
	$("#ssid5").val(data.WlanBaseCfg[index5g*4].SSID);
	if(data.WlanBaseCfg[4].SSID.indexOf("BackHaul") >-1)
	{
		SSIDList5G.options.remove(0);
		$("#ssid5").val(data.WlanBaseCfg[5].SSID);
	}
	if(data.WlanBaseCfg[5].SSID.indexOf("BackHaul") >-1)
	 {
		 SSIDList5G.options.remove(1);
	 }

    if (datas.WlanChan[index2g].X_BROADCOM_COM_WlgMode == 1 && datas.WlanChan[index2g].X_BROADCOM_COM_WlNProtection == 'auto' && datas.WlanChan[index2g].X_BROADCOM_COM_WlNmode == 'auto' && datas.WlanChan[index2g].X_BROADCOM_COM_WlHeFeatures == 0) {
        phytype = 0;
    }
    else if (datas.WlanChan[index2g].X_BROADCOM_COM_WlgMode == 1 && datas.WlanChan[index2g].X_BROADCOM_COM_WlNProtection == 'auto' && datas.WlanChan[index2g].X_BROADCOM_COM_WlNmode == 'auto' && datas.WlanChan[index2g].X_BROADCOM_COM_WlHeFeatures == -1) {
        phytype = 3;
    }
    else if (datas.WlanChan[index2g].X_BROADCOM_COM_WlgMode == 1 && datas.WlanChan[index2g].X_BROADCOM_COM_WlNProtection == 'off' && datas.WlanChan[index2g].X_BROADCOM_COM_WlNmode == 'off') {
        phytype = 1;
    }
    else if (datas.WlanChan[index2g].X_BROADCOM_COM_WlgMode == 0 && datas.WlanChan[index2g].X_BROADCOM_COM_WlNProtection == 'off' && datas.WlanChan[index2g].X_BROADCOM_COM_WlNmode == 'off') {
        phytype = 2;
    }
    var ttt=document.getElementById("WlanMode_select");
    widget.setSelect(ttt, phytype);

    if(datas.WlanChan[index5g].X_BROADCOM_COM_WlNProtection == 'auto' && datas.WlanChan[index5g].X_BROADCOM_COM_WlNmode == 'auto' && datas.WlanChan[index5g].X_BROADCOM_COM_WlHeFeatures == -1)
    {
        //    802.11n/ac/ax
        phytype5g = 0;
    }
    else if(datas.WlanChan[index5g].X_BROADCOM_COM_WlNProtection == 'off' && datas.WlanChan[index5g].X_BROADCOM_COM_WlNmode == 'off' && datas.WlanChan[index5g].X_BROADCOM_COM_WlHeFeatures == -1)
    {
        //    802.11a
        phytype5g = 1;
    }
    else if(datas.WlanChan[index5g].X_BROADCOM_COM_WlNProtection == 'auto' && datas.WlanChan[index5g].X_BROADCOM_COM_WlNmode == 'auto' && datas.WlanChan[index5g].X_BROADCOM_COM_WlHeFeatures == 0){
        //    802.11n/ac
        phytype5g = 2;
    }
    var ttt5g=document.getElementById("WlanMode_select_5g");
    widget.setSelect(ttt5g, phytype5g);

	//enable
	setCheckBoxValue("enable2g",data.WlanChan[index2g].Enable);
	//setCheckBoxValue("enablewifi",data.WlanBaseCfg[index2g*4].Enable);
	setCheckBoxValue("enable5g",data.WlanChan[index5g].Enable);

	//当2.4G 和5G 频段都关闭时，wifi总开关为关闭
	// if(data.WlanChan[index2g].Enable == "0"  && data.WlanChan[index5g].Enable == "0"){
	// 	setCheckBoxValue("enablewifiMain","0");
	// }
	// else{
	// 	setCheckBoxValue("enablewifiMain","1");
	// }

	//2.4G wps初始化
	if(data.WlanWps[0].Enable == "0"){
		setCheckBoxValue("enablewifiMps2g","0");
	}
	else{
		setCheckBoxValue("enablewifiMps2g","1");
	}
	//5G wps初始化
	if(data.WlanWps[4].Enable == "0"){
		setCheckBoxValue("enablewifiMps5g","0");
	}
	else{
		setCheckBoxValue("enablewifiMps5g","1");
	}

	//ssid enable
	setCheckBoxValue("enabelSSID2g",data.WlanBaseCfg[index2g*4].Enable);
	setCheckBoxValue("enabelSSID5g",data.WlanBaseCfg[index5g*4].Enable);

	//hide
	//setCheckBoxValue("hide",data.WlanSecurity[index2g*4].SSIDAdvertisementEnabled );
	setCheckBoxValue("hide2g",data.WlanSecurity[index2g*4].SSIDAdvertisementEnabled == "1"  ? "0":"1" );

	setCheckBoxValue("hide5g",data.WlanSecurity[index5g*4].SSIDAdvertisementEnabled == "1"  ? "0":"1" );


	//encription & password

	$("#encryption2g").val(data.WlanAuth[index2g*4].ModeEnabled);
	$("#encryption5g").val(data.WlanAuth[index5g*4].ModeEnabled);

	if($("#encryption2g")[0].selectedIndex=="0" || $("#encryption2g")[0].selectedIndex=="1")
	{
		showhide('jiami2gdiv', 1);
		showhide('jiami2gdiv1', 0);
		$("#jiami2g")[0].value="WEP";
		$("#jiami2g")[0].disabled=true;
	}
	if($("#encryption2g")[0].selectedIndex=="2" || $("#encryption2g")[0].selectedIndex=="3" || $("#encryption2g")[0].selectedIndex=="4")
	{
		showhide('jiami2gdiv', 0);
		showhide('jiami2gdiv1', 1);
		$("#jiami2g1").val(data.WlanAuth[index2g*4].X_BROADCOM_COM_WlWpaEncryption);
		if(data.WlanRepeater[0].SelectRadio =="1")
		{
			$("#jiami2g1").val(data.WlanAuth[1].X_BROADCOM_COM_WlWpaEncryption);
		}
	}
	if($("#encryption2g")[0].selectedIndex=="5")
	{
		showhide('jiami2gdiv', 1);
		showhide('jiami2gdiv1', 0);
		$("#jiami2g")[0].value="AES";
		$("#jiami2g")[0].disabled=true;
	}
	if($("#encryption2g")[0].selectedIndex=="6")
	{
		showhide('jiami2gdiv', 0);
		showhide('jiami2gdiv1', 0);
	}

	if($("#encryption5g")[0].selectedIndex=="0" || $("#encryption5g")[0].selectedIndex=="1")
	{
		showhide('jiami5gdiv', 1);
		showhide('jiami5gdiv1', 0);
		$("#jiami5g")[0].value="WEP";
		$("#jiami5g")[0].disabled=true;
	}
	if($("#encryption5g")[0].selectedIndex=="2" || $("#encryption5g")[0].selectedIndex=="3" || $("#encryption5g")[0].selectedIndex=="4")
	{
		showhide('jiami5gdiv', 0);
		showhide('jiami5gdiv1', 1);
		$("#jiami5g1").val(data.WlanAuth[index5g*4].X_BROADCOM_COM_WlWpaEncryption);
		if(data.WlanRepeater[0].SelectRadio =="2")
		{
			$("#jiami5g1").val(data.WlanAuth[5].X_BROADCOM_COM_WlWpaEncryption);
		}
	}
	if($("#encryption5g")[0].selectedIndex=="5")
	{
		showhide('jiami5gdiv', 1);
		showhide('jiami5gdiv1', 0);
		$("#jiami5g")[0].value="AES";
		$("#jiami5g")[0].disabled=true;
	}
	if($("#encryption5g")[0].selectedIndex=="6")
	{
		showhide('jiami5gdiv', 0);
		showhide('jiami5gdiv1', 0);
	}

	authmode1=data.WlanAuth[index2g*4].ModeEnabled;
	authmode5=data.WlanAuth[index5g*4].ModeEnabled;
	if(data.WlanRepeater[0].SelectRadio =="1")
	{
		authmode1=data.WlanAuth[1].ModeEnabled;
	}
	if(data.WlanRepeater[0].SelectRadio =="2")
	{
		authmode5=data.WlanAuth[5].ModeEnabled;
	}
	if ( authmode1 == "None")
	{
		$(".pw_2g").hide();
		//$(".pw_common").hide();
	}

	if ( authmode5 == "None")
	{
		$(".pw_5g").hide();	
	}

	if(authmode1.indexOf('WEP') > -1 ){
		$("#password2g").val(data.WlanAuth[index2g*4].X_BROADCOM_COM_WlKey1);
		if(data.WlanRepeater[0].SelectRadio =="1")
		{
			$("#password2g").val(data.WlanAuth[1].X_BROADCOM_COM_WlKey1);
		}
	}
	else{
		$("#password2g").val(data.WlanAuth[index2g*4].KeyPassphrase);
		if(data.WlanRepeater[0].SelectRadio =="1")
		{
			$("#password2g").val(data.WlanAuth[1].KeyPassphrase);
		}
	}
	if(authmode5.indexOf('WEP') > -1 ){
		$("#password5g").val(data.WlanAuth[index5g*4].X_BROADCOM_COM_WlKey1);
		if(data.WlanRepeater[0].SelectRadio =="2")
		{
			$("#password5g").val(data.WlanAuth[5].X_BROADCOM_COM_WlKey1);
		}
	}
	else{
		$("#password5g").val(data.WlanAuth[index5g*4].KeyPassphrase);
		if(data.WlanRepeater[0].SelectRadio =="2")
		{
			$("#password5g").val(data.WlanAuth[5].KeyPassphrase);
		}
	}
	//$("#password").val(data.WlanAuth[index2g*4].KeyPassphrase);
	//power

	$("#power2").val(data.WlanChan[index2g].TransmitPower);
	//$("#power2_").val(data.WlanChan[index2g].TransmitPower);
	$("#power5").val(data.WlanChan[index5g].TransmitPower);
	//$("#power5_").val(data.WlanChan[index5g].TransmitPower);
	
	
	//standard  X_BROADCOM_COM_Wlstandards
	//add by wh 2020.1.7 屏蔽工作模式
	// $("#standard2g").val(data.WlanChan[index2g].X_BROADCOM_COM_Wlstandards);
	//$("#standard2g_").val(data.WlanChan[index2g].X_BROADCOM_COM_Wlstandards);
	// $("#standard5g").val(data.WlanChan[index5g].X_BROADCOM_COM_Wlstandards);
	//$("#standard5g_").val(data.WlanChan[index5g].X_BROADCOM_COM_Wlstandards);
	
	
	//channel
	if ( data.WlanChan[index2g].AutoChannelEnable == "1" )
	{
		$("#channel2g").val("0");
		//$("#channel2g_").val("0");
	}
	else
	{
		$("#channel2g").val(data.WlanChan[index2g].Channel);
		//$("#channel2g_").val(data.WlanChan[index2g].Channel);
	}


	if ( data.WlanChan[index5g].AutoChannelEnable == "1" )
	{
		$("#channel5g").val("0");
		//$("#channel5g_").val("0");
	}
	else
	{
		$("#channel5g").val(data.WlanChan[index5g].Channel);
		//$("#channel5g_").val(data.WlanChan[index5g].Channel);
	}
	//bandwidth
	$("#bandwidth2g").val( getBandwidth(data,"2g") );
	//$("#bandwidth2g_").val( getBandwidth(data,"2g") );
	$("#bandwidth5g").val( getBandwidth(data,"5g") );	
	//$("#bandwidth5g_").val( getBandwidth(data,"5g") );
	if(data.WlanRepeater[0].SelectRadio =="1")
	{
		SSIDList.options.remove(0);
		$("#ssid1").val(data.WlanBaseCfg[1].SSID);
		setCheckBoxValue("enabelSSID2g",data.WlanBaseCfg[1].Enable);
		setCheckBoxValue("hide2g",data.WlanSecurity[1].SSIDAdvertisementEnabled == "1"  ? "0":"1" );
		$("#encryption2g").val(data.WlanAuth[1].ModeEnabled);
	}
	if(data.WlanRepeater[0].SelectRadio =="2")
	{
	   SSIDList5G.options.remove(0);
	   $("#ssid5").val(data.WlanBaseCfg[5].SSID);
	   setCheckBoxValue("enabelSSID5g",data.WlanBaseCfg[5].Enable);
	   setCheckBoxValue("hide5g",data.WlanSecurity[5].SSIDAdvertisementEnabled == "1"  ? "0":"1" );
	   	$("#encryption5g").val(data.WlanAuth[5].ModeEnabled);
	}
	if (datas.Meshcfg.Enable == 1)
	{
        if(datas.Meshcfg.mode == "2")
        {
            ssid1.disabled=true;
			ssid5.disabled=true;
			password2g.disabled=true;
			password5g.disabled=true;
        }
	}

	initSelect();
	
}



//Step3.校验参数合法性
function checkForm(formid,button_id)
{
	/*if ( $('#enable').is(":checked") )//双频合一
	{
		if (  $('#enablewifi').is(":checked") ) //enable WIFI
		{
			if ( $("#ssid").val().length == 0  )
			{
				alert("请输入无线名称");
				return false;
			}
			else if ( $("#ssid").val().length > 32   )
			{
				alert("无线名称最长只支持32个字符");
				return false;
			}
		}
	}
	else
	*/
   if ( button_id == "enablewifiPush2g" )
   {
	    if(datas.WlanWps[0].Enable == "0")
        {
            alert("请先使能	2.4G WPS按钮！");
            return 0;
		}
   }
	else if ( button_id == "enablewifiPush5g" )
	{
		if(datas.WlanWps[4].Enable == "0")
        {
            alert("请先使能	5G WPS按钮！");
            return 0;
        }
	}
	else
	{
			if ( $('#enable2g').is(":checked") )
			{
				if ( $("#ssid1").val().length == 0  )
				{
					iserror = 1;
					alert("请输入2.4g无线名称");
					return 0;
				}
				else if ( $("#ssid1").val().length > 32   )
				{
					iserror = 1;
					alert("2.4g无线名称最长只支持32个字符");
					return 0;
				}
			}

			if ( $('#enable5g').is(":checked") )
			{
				if ( $("#ssid5").val().length == 0  )
				{
					iserror = 1;
					alert("请输入5g无线名称");
					return 0;
				}
				else if ( $("#ssid5").val().length > 32   )
				{
					iserror = 1;
					alert("5g无线名称最长只支持32个字符");
					return 0;
				}
			}
			if($('#encryption2g')[0].selectedIndex != "6" && $('#password2g')[0].value == ""){
				iserror = 1;
				alert("请输入2.4g无线密码");
				return 0;
			}
			if($('#encryption5g')[0].selectedIndex != "6" && $('#password5g')[0].value == ""){
				iserror = 1;
				alert("请输入5g无线密码");
				return 0;
			}
			if($('#encryption2g')[0].selectedIndex == "0")
			{
				var val2g=$('#password2g')[0].value;
				if(val2g!='')
				{
					if ( valid.isValidKey(val2g, 5) == false ) {
						iserror = 1;
						alert('Key "' + val2g + '" 无效. 请输入5个ASCII字符或10个十六进制数字为一个64位WEP密钥.');
						return 0;
					}
				}
			}
			if($('#encryption2g')[0].selectedIndex == "1")
			{
				var val2g=$('#password2g')[0].value;
				if(val2g!='')
				{
					if ( valid.isValidKey(val2g, 13) == false ) {
						iserror = 1;
						alert('Key "' + val2g + '" 无效. 请输入13个ASCII字符或26个十六进制数字为128位WEP密钥.');
						return 0;
					}
				}
			}
			if($('#encryption5g')[0].selectedIndex == "0")
			{
				var val5g=$('#password5g')[0].value;
				if(val5g!='')
				{
					if ( valid.isValidKey(val5g, 5) == false ) {
						iserror = 1;
						alert('Key "' + val5g + '" 无效. 请输入5个ASCII字符或10个十六进制数字为一个64位WEP密钥.');
						return 0;
					}
				}
			}
			if($('#encryption5g')[0].selectedIndex == "1")
			{
				var val5g=$('#password5g')[0].value;
				if(val5g!='')
				{
					if ( valid.isValidKey(val5g, 13) == false ) {
						iserror = 1;
						alert('Key "' + val5g + '" 无效. 请输入13个ASCII字符或26个十六进制数字为128位WEP密钥.');
						return 0;
					}
				}
			}
		if($('#encryption2g')[0].selectedIndex == "2" || $('#encryption2g')[0].selectedIndex == "3" || $('#encryption2g')[0].selectedIndex == "4" || $('#encryption2g')[0].selectedIndex == "5") {
			var val2g = $('#password2g')[0].value;
			if (val2g != '') {
				if (valid.isValidWPAPskKey(val2g) == false) {
					iserror = 1;
					alert('WPA预共用的密钥应该在8个和63个ASCII字符或64个十六进制数字之间.');
					return 0;
				}
			}
		}
		if($('#encryption5g')[0].selectedIndex == "2" || $('#encryption5g')[0].selectedIndex == "3" || $('#encryption5g')[0].selectedIndex == "4" || $('#encryption5g')[0].selectedIndex == "5") {
			var val5g = $('#password5g')[0].value;
			if (val5g != '') {
				if (valid.isValidWPAPskKey(val5g) == false) {
					iserror = 1;
					alert('WPA预共用的密钥应该在8个和63个ASCII字符或64个十六进制数字之间.');
					return 0;
				}
			}
		}
		if($('#jiami2g1')[0].selectedIndex == "0" && $('#encryption2g')[0].selectedIndex == "3"){
			iserror = 1;
			alert("TKIP模式下不支持WPA2方式");
			return 0;
		}
		if(datas.region != "JiangXi"){
			if($('#jiami2g1')[0].selectedIndex == "1" && $('#encryption2g')[0].selectedIndex == "2"){
				iserror = 1;
				alert("AES模式下不支持WPA方式");
				return 0;
			}
		}
		if($('#jiami5g1')[0].selectedIndex == "0" && $('#encryption5g')[0].selectedIndex == "3"){
			iserror = 1;
			alert("TKIP模式下不支持WPA2方式");
			return 0;
		}
		if(datas.region != "JiangXi"){
			if($('#jiami5g1')[0].selectedIndex == "1" && $('#encryption5g')[0].selectedIndex == "2"){
				iserror = 1;
				alert("AES模式下不支持WPA方式");
				return 0;
			}
		}
	}
	return 1;
}

//Step4.拼Form
function createForm(formid,button_id)
{
	$('#'+formid ).empty();
	var docForm = document.getElementById(formid);
	
	var temp = "";
    if ( button_id == "enablewifiPush2g" )
    {
		docForm.appendChild(widget.createNewElem('a', 'set'));
		docForm.appendChild(widget.createNewElem('x', "Device.WiFi.AccessPoint.1.WPS." ));
		docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_Wfi_launch_wps',"1" ));
    }
	else if ( button_id == "enablewifiPush5g" )
	{
		docForm.appendChild(widget.createNewElem('a', 'set'));
		docForm.appendChild(widget.createNewElem('x', "Device.WiFi.AccessPoint.5.WPS." ));
		docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_Wfi_launch_wps',"1" ));
	}
	/*if ( $('#enable').is(":checked") )//双频合一
	{
		docForm.appendChild(widget.createNewElem('a', 'set'));
		console.log( datas.WlanBandsteering.fullPath );
		docForm.appendChild(widget.createNewElem('x', datas.WlanBandsteering.fullPath));
		docForm.appendChild(widget.createNewElem('Enable', "1" ));
		
		if (  $('#enablewifi').is(":checked") ) //enable WIFI
		{
			//2G
			//Enable
			docForm.appendChild(widget.createNewElem('a', 'set'));
			docForm.appendChild(widget.createNewElem('x', datas.WlanBaseCfg[index2g*4].fullPath ));
			docForm.appendChild(widget.createNewElem('Enable', "1" ));
			//SSID
			docForm.appendChild(widget.createNewElem('SSID', $("#ssid").val() ));

			//Hide
			docForm.appendChild(widget.createNewElem('a', 'set'));
			docForm.appendChild(widget.createNewElem('x', datas.WlanSecurity[index2g*4].fullPath ));
			docForm.appendChild(widget.createNewElem('SSIDAdvertisementEnabled', $("#hide").is(":checked")?"0":"1"  ));

			//Encription & Password
			docForm.appendChild(widget.createNewElem('a', 'set'));
			docForm.appendChild(widget.createNewElem('x', datas.WlanAuth[index2g*4].fullPath ));
			setAuthMode( "encryption" ,index2g,docForm);
			if ( $("#encryption").val() != "none")
			{
				docForm.appendChild(widget.createNewElem('KeyPassphrase', $("#password").val() ));
			}		
			
			//Standard
			docForm.appendChild(widget.createNewElem('a', 'set'));
			docForm.appendChild(widget.createNewElem('x', datas.WlanChan[index2g].fullPath ));
			docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_Wlstandards', $("#standard2g_").val() ));
			if(datas.WlanChan[index2g].Enable == 0)
			{
				docForm.appendChild(widget.createNewElem('Enable', "1"));
			}


			//Bandwidth
			setBandWidth( "bandwidth2g_", "channel2g_" ,docForm);

			//Channel
			if ( $("#channel2g_").val() == "0" )
			{
				docForm.appendChild(widget.createNewElem('AutoChannelEnable',"1" ));
			}
			else
			{
				docForm.appendChild(widget.createNewElem('AutoChannelEnable',"0" ));
				docForm.appendChild(widget.createNewElem('Channel',$("#channel2g_").val() ));
			}
			//Power //TransmitPower
			docForm.appendChild(widget.createNewElem('TransmitPower',$("#power2_").val() ));


			///////////////////////////5G
			
			//Enable
			docForm.appendChild(widget.createNewElem('a', 'set'));
			docForm.appendChild(widget.createNewElem('x', datas.WlanBaseCfg[index5g*4].fullPath ));
			docForm.appendChild(widget.createNewElem('Enable', "1" ));
			//SSID
			docForm.appendChild(widget.createNewElem('SSID', $("#ssid").val() ));

			//Hide
			docForm.appendChild(widget.createNewElem('a', 'set'));
			docForm.appendChild(widget.createNewElem('x', datas.WlanSecurity[index5g*4].fullPath ));
			docForm.appendChild(widget.createNewElem('SSIDAdvertisementEnabled', $("#hide").is(":checked")?"0":"1"  ));

			docForm.appendChild(widget.createNewElem('a', 'set'));
			docForm.appendChild(widget.createNewElem('x', datas.WlanAuth[index5g*4].fullPath ));
			setAuthMode( "encryption" ,index5g,docForm);

			//Password
			if ( $("#encryption").val() != "none")
			{
				docForm.appendChild(widget.createNewElem('KeyPassphrase', $("#password").val() ));
			}
			
			//Standard
			//add by wh 2020.1.7 屏蔽工作模式
			//docForm.appendChild(widget.createNewElem('a', 'set'));
			//docForm.appendChild(widget.createNewElem('x', datas.WlanChan[index5g].fullPath ));
			//docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_Wlstandards', $("#standard5g_").val() ));
			//if(datas.WlanChan[index5g].Enable == 0)
			//{
			//	docForm.appendChild(widget.createNewElem('Enable', "1"));
			//}


			//Bandwidth
			setBandWidth( "bandwidth5g_", "channel5g_" ,docForm);

			//Channel
			if ( $("#channel5g_").val() == "0" )
			{
				docForm.appendChild(widget.createNewElem('AutoChannelEnable',"1" ));
			}
			else
			{
				docForm.appendChild(widget.createNewElem('AutoChannelEnable',"0" ));
				docForm.appendChild(widget.createNewElem('Channel',$("#channel25g_").val() ));
			}
			//Power //TransmitPower
			docForm.appendChild(widget.createNewElem('TransmitPower',$("#power5_").val() ));
			

		}
		else
		{
			//Enable
			docForm.appendChild(widget.createNewElem('a', 'set'));
			docForm.appendChild(widget.createNewElem('x', datas.WlanBaseCfg[index2g*4].fullPath ));
			docForm.appendChild(widget.createNewElem('Enable', '0'));

			docForm.appendChild(widget.createNewElem('a', 'set'));
			docForm.appendChild(widget.createNewElem('x', datas.WlanBaseCfg[index5g*4].fullPath ));
			docForm.appendChild(widget.createNewElem('Enable', '0'));
		}
	}
	else */
	//非双频合一

	// if(!$('#enablewifiMain').is(":checked")){
	// 	//WiFi 总开关为关闭
	//
	// 	//2.4G 频段 关闭
	// 	docForm.appendChild(widget.createNewElem('a', 'set'));
	// 	docForm.appendChild(widget.createNewElem('x', datas.WlanChan[index2g].fullPath ));
	// 	docForm.appendChild(widget.createNewElem('Enable', "0" ));
	// 	//5G 频段 关闭
	// 	docForm.appendChild(widget.createNewElem('a', 'set'));
	// 	docForm.appendChild(widget.createNewElem('x', datas.WlanChan[index5g].fullPath ));
	// 	docForm.appendChild(widget.createNewElem('Enable', "0" ));
	// }
	else
	{
		//docForm.appendChild(widget.createNewElem('a', 'set'));
		//docForm.appendChild(widget.createNewElem('x', datas.WlanBandsteering.fullPath  ));
		//docForm.appendChild(widget.createNewElem('Enable', '0'));
		//2.4G wps
		if($('#enablewifiMps2g').is(":checked")){
			docForm.appendChild(widget.createNewElem('a', 'set'));
			docForm.appendChild(widget.createNewElem('x', "Device.WiFi.AccessPoint.1.WPS." ));
			docForm.appendChild(widget.createNewElem('Enable', "1" ));
		}
		else{
			docForm.appendChild(widget.createNewElem('a', 'set'));
			docForm.appendChild(widget.createNewElem('x', "Device.WiFi.AccessPoint.1.WPS." ));
			docForm.appendChild(widget.createNewElem('Enable', "0" ));
		}
		//5G wps
		if($('#enablewifiMps5g').is(":checked")){
			docForm.appendChild(widget.createNewElem('a', 'set'));
			docForm.appendChild(widget.createNewElem('x', "Device.WiFi.AccessPoint.5.WPS." ));
			docForm.appendChild(widget.createNewElem('Enable', "1" ));
		}
		else{
			docForm.appendChild(widget.createNewElem('a', 'set'));
			docForm.appendChild(widget.createNewElem('x', "Device.WiFi.AccessPoint.5.WPS." ));
			docForm.appendChild(widget.createNewElem('Enable', "0" ));
		}

		//2G		
		if (  $('#enable2g').is(":checked") ) //enable WIFI
		{
			//2G
			var index2gSet=$("#SSIDList").val();
			index2gSet =index2gSet-1;

			docForm.appendChild(widget.createNewElem('a', 'set'));
			docForm.appendChild(widget.createNewElem('x', datas.WlanChan[index2g].fullPath ));
			//Bandwidth
			setBandWidth( "bandwidth2g", "channel2g" ,docForm);

			//Channel
			if ( $("#channel2g").val() == "0" )
			{
				docForm.appendChild(widget.createNewElem('AutoChannelEnable',"1" ));
			}
			else
			{
				docForm.appendChild(widget.createNewElem('AutoChannelEnable',"0" ));
				docForm.appendChild(widget.createNewElem('Channel',$("#channel2g").val() ));
			}
			//Power //TransmitPower
			docForm.appendChild(widget.createNewElem('TransmitPower',$("#power2").val() ));
            switch(document.getElementById("WlanMode_select").value)
            {
                case '0':
                    docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlgMode', '1'));
                    docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlNProtection', 'auto'));
                    docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlNmode', 'auto'));
                    docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlHeFeatures', '0'));
                    break;
                case '1':
                    docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlgMode', '1'));
                    docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlNProtection', 'off'));
                    docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlNmode', 'off'));
                    break;
                case '2':
                    docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlgMode', '0'));
                    docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlNProtection', 'off'));
                    docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlNmode', 'off'));
                    break;
                case '3':
                    docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlgMode', '1'));
                    docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlNProtection', 'auto'));
                    docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlNmode', 'auto'));
                    docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlHeFeatures', '-1'));
                    break;
            }
			//Enable
			docForm.appendChild(widget.createNewElem('Enable', "1" ));


			if(datas.WlanRepeater[0].SelectRadio =="1")
			{
				//Enable
				docForm.appendChild(widget.createNewElem('a', 'set'));
				docForm.appendChild(widget.createNewElem('x', datas.WlanBaseCfg[index2gSet].fullPath ));
				docForm.appendChild(widget.createNewElem('Enable', $("#enabelSSID2g").is(":checked")?"1":"0"  ));
				//SSID
				docForm.appendChild(widget.createNewElem('SSID', $("#ssid1").val() ));

				//Hide
				docForm.appendChild(widget.createNewElem('a', 'set'));
				docForm.appendChild(widget.createNewElem('x', datas.WlanSecurity[index2gSet].fullPath ));
				docForm.appendChild(widget.createNewElem('SSIDAdvertisementEnabled', $("#hide2g").is(":checked")?"0":"1"  ));

				//Encription & Password
				docForm.appendChild(widget.createNewElem('a', 'set'));
				docForm.appendChild(widget.createNewElem('x', datas.WlanAuth[index2gSet].fullPath ));
			}
			else{
				//Enable
				docForm.appendChild(widget.createNewElem('a', 'set'));
				docForm.appendChild(widget.createNewElem('x', datas.WlanBaseCfg[index2gSet].fullPath ));
				docForm.appendChild(widget.createNewElem('Enable', $("#enabelSSID2g").is(":checked")?"1":"0"  ));
				//SSID
				docForm.appendChild(widget.createNewElem('SSID', $("#ssid1").val() ));

				//Hide
				docForm.appendChild(widget.createNewElem('a', 'set'));
				docForm.appendChild(widget.createNewElem('x', datas.WlanSecurity[index2gSet].fullPath ));
				docForm.appendChild(widget.createNewElem('SSIDAdvertisementEnabled', $("#hide2g").is(":checked")?"0":"1"  ));

				//Encription & Password
				docForm.appendChild(widget.createNewElem('a', 'set'));
				docForm.appendChild(widget.createNewElem('x', datas.WlanAuth[index2gSet].fullPath ));
				//setAuthMode( "encryption2g" ,index2g,docForm);
			}

			docForm.appendChild(widget.createNewElem('ModeEnabled',$("#encryption2g").val() ));
			if ( $("#encryption2g").val() != "None")
			{
				if($("#encryption2g").val().indexOf("WEP") > -1){
					// docForm.appendChild(widget.createNewElem('WEPKey', $("#password2g").val() ));
					docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlKey1', $("#password2g").val() ));
				}
				else{
					docForm.appendChild(widget.createNewElem('KeyPassphrase', $("#password2g").val() ));
					if($("#encryption2g").val().indexOf("Personal") > -1)
						{
							docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlWpaEncryption', $("#jiami2g1").val() ));
						}
				}
			}

			//Standard
			//add by wh 2020.1.7 屏蔽工作模式
			// docForm.appendChild(widget.createNewElem('a', 'set'));
			// docForm.appendChild(widget.createNewElem('x', datas.WlanChan[index2g].fullPath ));
			// docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_Wlstandards', $("#standard2g").val() ));
			// if(datas.WlanChan[index2g].Enable == 0)
			// {
			// 	docForm.appendChild(widget.createNewElem('Enable', "1"));
			// }
		}
		else
		{
			//Enable
			docForm.appendChild(widget.createNewElem('a', 'set'));
			docForm.appendChild(widget.createNewElem('x', datas.WlanChan[index2g].fullPath ));
			docForm.appendChild(widget.createNewElem('Enable', "0" ));		
		}


		//5G
		if (  $('#enable5g').is(":checked") ) //enable WIFI
		{
			var index5gSet=$("#SSIDList5G").val();
			index5gSet = index5gSet-1;

			docForm.appendChild(widget.createNewElem('a', 'set'));
			docForm.appendChild(widget.createNewElem('x', datas.WlanChan[index5g].fullPath ));

			//Bandwidth
			setBandWidth( "bandwidth5g", "channel5g" ,docForm);

			//Channel
			if ( $("#channel5g").val() == "0" )
			{
				docForm.appendChild(widget.createNewElem('AutoChannelEnable',"1" ));
			}
			else
			{
				docForm.appendChild(widget.createNewElem('AutoChannelEnable',"0" ));
				docForm.appendChild(widget.createNewElem('Channel',$("#channel5g").val() ));
			}
			//Power //TransmitPower
			docForm.appendChild(widget.createNewElem('TransmitPower',$("#power5").val() ));
            switch(document.getElementById("WlanMode_select_5g").value)
            {
                case '0':
                    docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlNProtection', 'auto'));
                    docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlNmode', 'auto'));
                    docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlHeFeatures', '-1'));
                    break;
                case '1':
                    docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlNProtection', 'off'));
                    docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlNmode', 'off'));
                    docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlHeFeatures', '-1'));
                    break;
                case '2':
                    docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlNProtection', 'auto'));
                    docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlNmode', 'auto'));
                    docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlHeFeatures', '0'));
                    break;

            }
			//Enable
			docForm.appendChild(widget.createNewElem('Enable', "1" ));

			if(datas.WlanRepeater[0].SelectRadio =="2")
			{
				//Enable
				docForm.appendChild(widget.createNewElem('a', 'set'));
				docForm.appendChild(widget.createNewElem('x', datas.WlanBaseCfg[index5gSet].fullPath ));
				docForm.appendChild(widget.createNewElem('Enable', $("#enabelSSID5g").is(":checked")?"1":"0"  ));
				//SSID
				docForm.appendChild(widget.createNewElem('SSID', $("#ssid5").val() ));

				//Hide
				docForm.appendChild(widget.createNewElem('a', 'set'));
				docForm.appendChild(widget.createNewElem('x', datas.WlanSecurity[index5gSet].fullPath ));
				docForm.appendChild(widget.createNewElem('SSIDAdvertisementEnabled', $("#hide5g").is(":checked")?"0":"1"  ));

				//Encription & Password
				docForm.appendChild(widget.createNewElem('a', 'set'));
				docForm.appendChild(widget.createNewElem('x', datas.WlanAuth[index5gSet].fullPath ));
			}
			else{
				//Enable
				docForm.appendChild(widget.createNewElem('a', 'set'));
				docForm.appendChild(widget.createNewElem('x', datas.WlanBaseCfg[index5gSet].fullPath ));
				docForm.appendChild(widget.createNewElem('Enable', $("#enabelSSID5g").is(":checked")?"1":"0"  ));
				//SSID
				docForm.appendChild(widget.createNewElem('SSID', $("#ssid5").val() ));


				//Hide
				docForm.appendChild(widget.createNewElem('a', 'set'));
				docForm.appendChild(widget.createNewElem('x', datas.WlanSecurity[index5gSet].fullPath ));
				docForm.appendChild(widget.createNewElem('SSIDAdvertisementEnabled', $("#hide5g").is(":checked")?"0":"1"  ));

				//Encription & Password
				docForm.appendChild(widget.createNewElem('a', 'set'));
				docForm.appendChild(widget.createNewElem('x', datas.WlanAuth[index5gSet].fullPath ));
				//setAuthMode( "encryption5g" ,index5g,docForm);
			}

			docForm.appendChild(widget.createNewElem('ModeEnabled',$("#encryption5g").val() ));
			if ( $("#encryption5g").val() != "None")
			{
				if($("#encryption5g").val().indexOf("WEP") > -1){
					// docForm.appendChild(widget.createNewElem('WEPKey', $("#password5g").val() ));
					docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlKey1', $("#password5g").val() ));
				}
				else{
					docForm.appendChild(widget.createNewElem('KeyPassphrase', $("#password5g").val() ));
					if($("#encryption2g").val().indexOf("Personal") > -1)
					{
						docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_WlWpaEncryption', $("#jiami5g1").val() ));
					}
				}
			}
			//Standard
			//add by wh 2020.1.7 屏蔽工作模式 Wi-Fi双频合一
			// docForm.appendChild(widget.createNewElem('a', 'set'));
			// docForm.appendChild(widget.createNewElem('x', datas.WlanChan[index5g].fullPath ));
			// docForm.appendChild(widget.createNewElem('X_BROADCOM_COM_Wlstandards', $("#standard5g").val() ));
			// if(datas.WlanChan[index5g].Enable == 0)
			// {
			// 	docForm.appendChild(widget.createNewElem('Enable', "1"));
			// }
		}
		else
		{
			//Enable
			docForm.appendChild(widget.createNewElem('a', 'set'));
			docForm.appendChild(widget.createNewElem('x', datas.WlanChan[index5g].fullPath ));
			docForm.appendChild(widget.createNewElem('Enable', "0" ));
		}
		docForm.appendChild(widget.createNewElem('a', 'set'));
		docForm.appendChild(widget.createNewElem('x', datas.WiFiSameSSID[0].fullPath ));
		if(enableSameSSID.checked == true)
		{
			docForm.appendChild(widget.createNewElem('SameSSID', "1" ));
		}
		else{
			docForm.appendChild(widget.createNewElem('SameSSID', "0" ));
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
	// genChannelOptions();
	display_Init();
	initPageParams();
	transPage();
	initStyle();	
	
	var u = navigator.userAgent;
	var isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
	var isAndroid = u.indexOf('Android') > -1 || u.indexOf('Adr') > -1;
	if(isAndroid)
	{
        document.getElementsByClassName("content")[0].style.width='850px';
        document.getElementsByClassName("table0")[0].style.width='700px';
	}
});	


function showpasswordfun(){
	var indxkey2g=$("#SSIDList").val()-1;
	console.log(this);
	var pic=$('#showpassword').attr('src').split('/');
	console.log(pic);
	if ( pic[ pic.length - 1 ] == "eye.png" )
	{
		$('#password2gshow').html('' +
			'<input type="password" id="password2g" class="input_text1">' +
			'<img src="../uimage/close-eye.png" id="showpassword" for="#password5sg">' +
			'');
		if(dataobj.WlanAuth[indxkey2g].ModeEnabled.indexOf('WEP') > -1 ){
			$("#password2g").val(dataobj.WlanAuth[indxkey2g].X_BROADCOM_COM_WlKey1);
			if(dataobj.WlanRepeater[0].SelectRadio =="1")
			{
				$("#password2g").val(dataobj.WlanAuth[3].X_BROADCOM_COM_WlKey1);
			}
		}
		else{
			$("#password2g").val(dataobj.WlanAuth[indxkey2g].KeyPassphrase);
			if(dataobj.WlanRepeater[0].SelectRadio =="1")
			{
				$("#password2g").val(dataobj.WlanAuth[3].KeyPassphrase);
			}
		}
		$('#showpassword').on('click', function () {
			showpasswordfun();
		});
	}
	else if ( pic[ pic.length - 1 ] == "close-eye.png" )
	{
		$('#password2gshow').html('' +
			'<input type="text" id="password2g" class="input_text1">' +
			'<img src="../uimage/eye.png" id="showpassword" for="#password5sg">' +
			'');
		if(dataobj.WlanAuth[indxkey2g].ModeEnabled.indexOf('WEP') > -1 ){
			$("#password2g").val(dataobj.WlanAuth[indxkey2g].X_BROADCOM_COM_WlKey1);
			if(dataobj.WlanRepeater[0].SelectRadio =="1")
			{
				$("#password2g").val(dataobj.WlanAuth[3].X_BROADCOM_COM_WlKey1);
			}
		}
		else{
			$("#password2g").val(dataobj.WlanAuth[indxkey2g].KeyPassphrase);
			if(dataobj.WlanRepeater[0].SelectRadio =="1")
			{
				$("#password2g").val(dataobj.WlanAuth[3].KeyPassphrase);
			}
		}
		$('#showpassword').on('click', function () {
			showpasswordfun();
		});
	}
}
function showpassword5gfun(){
	var indxkey5g=$("#SSIDList5G").val()-1;
	var pic5g=$('#showpassword5g').attr('src').split('/');
	console.log(pic5g);
	if ( pic5g[ pic5g.length - 1 ] == "eye.png" )
	{
		$('#password5gshow').html('' +
			'<input type="password" id="password5g" class="input_text1">' +
			'<img src="../uimage/close-eye.png" id="showpassword5g" for="#password5sg">' +
			'');
		if(dataobj.WlanAuth[indxkey5g].ModeEnabled.indexOf('WEP') > -1 ){
			$("#password5g").val(dataobj.WlanAuth[indxkey5g].X_BROADCOM_COM_WlKey1);
			if(dataobj.WlanRepeater[0].SelectRadio =="2")
			{
				$("#password2g").val(dataobj.WlanAuth[7].X_BROADCOM_COM_WlKey1);
			}
		}
		else{
			$("#password5g").val(dataobj.WlanAuth[indxkey5g].KeyPassphrase);
			if(dataobj.WlanRepeater[0].SelectRadio =="2")
			{
				$("#password2g").val(dataobj.WlanAuth[7].KeyPassphrase);
			}
		}
		$('#showpassword5g').on('click', function () {
			showpassword5gfun();
		});
	}
	else if ( pic5g[ pic5g.length - 1 ] == "close-eye.png" )
	{
		$('#password5gshow').html('' +
			'<input type="text" id="password5g" class="input_text1">' +
			'<img src="../uimage/eye.png" id="showpassword5g" for="#password5sg">' +
			'');
		if(dataobj.WlanAuth[indxkey5g].ModeEnabled.indexOf('WEP') > -1 ){
			$("#password5g").val(dataobj.WlanAuth[indxkey5g].X_BROADCOM_COM_WlKey1);
			if(dataobj.WlanRepeater[0].SelectRadio =="2")
			{
				$("#password2g").val(dataobj.WlanAuth[7].X_BROADCOM_COM_WlKey1);
			}
		}
		else{
			$("#password5g").val(dataobj.WlanAuth[indxkey5g].KeyPassphrase);
			if(dataobj.WlanRepeater[0].SelectRadio =="2")
			{
				$("#password2g").val(dataobj.WlanAuth[7].KeyPassphrase);
			}
		}
		$('#showpassword5g').on('click', function () {
			showpassword5gfun();
		});
	}
}
function initStyle()
{
	// initSelect();
	//checkDualEnable();
	/*
	$myselect.val()
	$myselect.find("option:selected").text() 
	*/

	
	/*<!--密码框3-->*/
	$('#showpassword').on('click', function () {
		showpasswordfun();
	});

	$('#showpassword5g').on('click', function () {
		showpassword5gfun();
	});	
	/*<!--密码框3-->*/
	
	/*屏蔽双频同名
	$('#enable').on('click',function(){
		checkDualEnable();
		if ( !$('#enable').is(":checked") )
		{
			if (  $("#ssid1").val().length == 0 )
			{
				$("#ssid1").val(   $("#ssid").val()  );
				$("#ssid5").val(   $("#ssid").val() + "_5G"  );
			}

			if ( $("#ssid5").val().indexOf(  $("#ssid1").val() ) == -1 )
			{
				$("#ssid5").val(   $("#ssid1").val() + "_5G"  );
			}
			$("#notice_close_dual").click();
		}
	});*/
	$("#enablewifiPush2g").on('click',function(){
	progressing_bar(20000, 1000);
	submitForm('','enablewifiPush2g');
	});
	
	$("#enablewifiPush5g").on('click',function(){
	progressing_bar(20000, 1000);
	submitForm('','enablewifiPush5g');
	});

	$("#unifyssid").on('click',function(){
		$("#lean_overlay").click();
	});

	$("#saveValues").on('click',function(){
		$("#notice_disconnect").click();
	});

	$("#cancel").on('click',function(){
		$("#lean_overlay").click();
	});

    $("#commit").on('click',function(){
		submitForm('','');
		if(!iserror)
		{
			progressing_bar(10000, 1000);
		}
		else{
			window.location.reload();
		}
    });

	$(".encriptionMode").on("change",function(){
		authModeChange(this.id)
	});

	//$('#enablewifi').on('click',function(){
	//	showDualCfg();
	//});

	//authModeChange("encryption");
	authModeChange("encryption5g");
	authModeChange("encryption2g");
	$("#SSIDList5G").on("change",function(){
		initPages5g((parseInt($("#SSIDList5G").val())) - 1);
	});
	$("#SSIDList").on("change",function(){
		initPages2g((parseInt($("#SSIDList").val())) - 1);
	});
	// $("#enablewifiMain").on("click",function(){
	// 	if($('#enablewifiMain').is(":checked")){
	// 		setCheckBoxValue("enable2g","1");
	// 		setCheckBoxValue("enable5g","1");
	// 	}
	// 	else{
	// 		setCheckBoxValue("enable2g","0");
	// 		setCheckBoxValue("enable5g","0");
	// 	}
	//
	// });
	$("#enablewifiMps2g").on("click",function(){
		if($('#enablewifiMps2g').is(":checked")){
			setCheckBoxValue("enablewifiMps2g","1");
		}
		else{
			setCheckBoxValue("enablewifiMps2g","0");
		}
	});
	$("#enablewifiMps5g").on("click",function(){
		if($('#enablewifiMps5g').is(":checked")){
			setCheckBoxValue("enablewifiMps5g","1");
		}
		else{
			setCheckBoxValue("enablewifiMps5g","0");
		}
	});
}

function showDualCfg()
{
	if ( $('#enablewifi').is(":checked") )
	{
		$(".dualcfg").show();
	}
	else
	{
		$(".dualcfg").hide();
	}
}

function genChannelOptions()
{
	gen2gChannel("#channel2g");
	gen5gChannel("#channel5g");
	//gen5gChannel("#channel5g_");
}

function gen2gChannel(sel_id)
{
	var vCountryRegionABand = 'all';//need get the country region band
	var index = 0;
	var ctlChannel_ID = $(sel_id);
	$("<option value='0'>"+"自动"+"</option>").appendTo(ctlChannel_ID);

		if(datas.WlanChan[0].SupportedChannelBandwidth == "20MHz")
		{
			$("<option value='1'>1</option>").appendTo(ctlChannel_ID);
			$("<option value='2'>2</option>").appendTo(ctlChannel_ID);
			$("<option value='3'>3</option>").appendTo(ctlChannel_ID);
			$("<option value='4'>4</option>").appendTo(ctlChannel_ID);
			$("<option value='5'>5</option>").appendTo(ctlChannel_ID);
			$("<option value='6'>6</option>").appendTo(ctlChannel_ID);
			$("<option value='7'>7</option>").appendTo(ctlChannel_ID);
			$("<option value='8'>8</option>").appendTo(ctlChannel_ID);
			$("<option value='9'>9</option>").appendTo(ctlChannel_ID);
			$("<option value='10'>10</option>").appendTo(ctlChannel_ID);
			$("<option value='11'>11</option>").appendTo(ctlChannel_ID);
			$("<option value='12'>12</option>").appendTo(ctlChannel_ID);
			$("<option value='13'>13</option>").appendTo(ctlChannel_ID);
		}
		if(datas.WlanChan[0].SupportedChannelBandwidth == "40MHz" && datas.WlanChan[0].X_BROADCOM_COM_WlObssCoex == "0")
		{
			$("<option value='1'>1</option>").appendTo(ctlChannel_ID);
			$("<option value='2'>2</option>").appendTo(ctlChannel_ID);
			$("<option value='3'>3</option>").appendTo(ctlChannel_ID);
			$("<option value='4'>4</option>").appendTo(ctlChannel_ID);
			$("<option value='5'>5</option>").appendTo(ctlChannel_ID);
			$("<option value='6'>6</option>").appendTo(ctlChannel_ID);
			$("<option value='7'>7</option>").appendTo(ctlChannel_ID);
			$("<option value='8'>8</option>").appendTo(ctlChannel_ID);
			$("<option value='9'>9</option>").appendTo(ctlChannel_ID);
			$("<option value='10'>10</option>").appendTo(ctlChannel_ID);
			$("<option value='11'>11</option>").appendTo(ctlChannel_ID);
			$("<option value='12'>12</option>").appendTo(ctlChannel_ID);
			$("<option value='13'>13</option>").appendTo(ctlChannel_ID);
		}
		if(datas.WlanChan[0].SupportedChannelBandwidth == "40MHz" && datas.WlanChan[0].X_BROADCOM_COM_WlObssCoex == "1")
		{
			$("<option value='1'>1</option>").appendTo(ctlChannel_ID);
			$("<option value='2'>2</option>").appendTo(ctlChannel_ID);
			$("<option value='3'>3</option>").appendTo(ctlChannel_ID);
			$("<option value='4'>4</option>").appendTo(ctlChannel_ID);
			$("<option value='5'>5</option>").appendTo(ctlChannel_ID);
			$("<option value='6'>6</option>").appendTo(ctlChannel_ID);
			$("<option value='7'>7</option>").appendTo(ctlChannel_ID);
			$("<option value='8'>8</option>").appendTo(ctlChannel_ID);
			$("<option value='9'>9</option>").appendTo(ctlChannel_ID);
			$("<option value='10'>10</option>").appendTo(ctlChannel_ID);
			$("<option value='11'>11</option>").appendTo(ctlChannel_ID);
			$("<option value='12'>12</option>").appendTo(ctlChannel_ID);
			$("<option value='13'>13</option>").appendTo(ctlChannel_ID);
		}
}
function gen5gChannel(sel_id)
{
	var vCountryRegionABand = 'all';//need get the country region band
	var index = 0;
	var ctlChannel_ID = $(sel_id);
	$("<option value='0'>"+"自动"+"</option>").appendTo(ctlChannel_ID);
		if(vCountryRegionABand == 0){	
			$("<option value='36'>36</option>").appendTo(ctlChannel_ID);
			$("<option value='40'>40</option>").appendTo(ctlChannel_ID);
			$("<option value='44'>44</option>").appendTo(ctlChannel_ID);
			$("<option value='48'>48</option>").appendTo(ctlChannel_ID);
			$("<option value='52'>52</option>").appendTo(ctlChannel_ID);
			$("<option value='56'>56</option>").appendTo(ctlChannel_ID);
			$("<option value='60'>60</option>").appendTo(ctlChannel_ID);
			$("<option value='64'>64</option>").appendTo(ctlChannel_ID);
			$("<option value='149'>149</option>").appendTo(ctlChannel_ID);
			$("<option value='153'>153</option>").appendTo(ctlChannel_ID);
			$("<option value='157'>157</option>").appendTo(ctlChannel_ID);
			$("<option value='161'>161</option>").appendTo(ctlChannel_ID);
			$("<option value='165'>165</option>").appendTo(ctlChannel_ID);
		}else if(vCountryRegionABand == 1){
			$("<option value='36'>36</option>").appendTo(ctlChannel_ID);
			$("<option value='40'>40</option>").appendTo(ctlChannel_ID);
			$("<option value='44'>44</option>").appendTo(ctlChannel_ID);
			$("<option value='48'>48</option>").appendTo(ctlChannel_ID);
			$("<option value='52'>52</option>").appendTo(ctlChannel_ID);
			$("<option value='56'>56</option>").appendTo(ctlChannel_ID);
			$("<option value='60'>60</option>").appendTo(ctlChannel_ID);
			$("<option value='64'>64</option>").appendTo(ctlChannel_ID);
			$("<option value='100'>100</option>").appendTo(ctlChannel_ID);
			$("<option value='104'>104</option>").appendTo(ctlChannel_ID);
			$("<option value='108'>108</option>").appendTo(ctlChannel_ID);
			$("<option value='112'>112</option>").appendTo(ctlChannel_ID);
			$("<option value='116'>116</option>").appendTo(ctlChannel_ID);
			$("<option value='120'>120</option>").appendTo(ctlChannel_ID);
			$("<option value='124'>124</option>").appendTo(ctlChannel_ID);
			$("<option value='128'>128</option>").appendTo(ctlChannel_ID);
			$("<option value='132'>132</option>").appendTo(ctlChannel_ID);
			$("<option value='136'>136</option>").appendTo(ctlChannel_ID);
			$("<option value='140'>140</option>").appendTo(ctlChannel_ID);
		}else if(vCountryRegionABand == 2){
			$("<option value='36'>36</option>").appendTo(ctlChannel_ID);
			$("<option value='40'>40</option>").appendTo(ctlChannel_ID);
			$("<option value='44'>44</option>").appendTo(ctlChannel_ID);
			$("<option value='48'>48</option>").appendTo(ctlChannel_ID);
			$("<option value='52'>52</option>").appendTo(ctlChannel_ID);
			$("<option value='56'>56</option>").appendTo(ctlChannel_ID);
			$("<option value='60'>60</option>").appendTo(ctlChannel_ID);
			$("<option value='64'>64</option>").appendTo(ctlChannel_ID);
		}else if(vCountryRegionABand == 3){
			$("<option value='52'>52</option>").appendTo(ctlChannel_ID);
			$("<option value='56'>56</option>").appendTo(ctlChannel_ID);
			$("<option value='60'>60</option>").appendTo(ctlChannel_ID);
			$("<option value='64'>64</option>").appendTo(ctlChannel_ID);
			$("<option value='149'>149</option>").appendTo(ctlChannel_ID);
			$("<option value='153'>153</option>").appendTo(ctlChannel_ID);
			$("<option value='157'>157</option>").appendTo(ctlChannel_ID);
			$("<option value='161'>161</option>").appendTo(ctlChannel_ID);
		}else if(vCountryRegionABand == 4){			
			$("<option value='149'>149</option>").appendTo(ctlChannel_ID);
			$("<option value='153'>153</option>").appendTo(ctlChannel_ID);
			$("<option value='157'>157</option>").appendTo(ctlChannel_ID);
			$("<option value='161'>161</option>").appendTo(ctlChannel_ID);
			$("<option value='165'>165</option>").appendTo(ctlChannel_ID);
		}else if(vCountryRegionABand == 5){
			$("<option value='149'>149</option>").appendTo(ctlChannel_ID);
			$("<option value='153'>153</option>").appendTo(ctlChannel_ID);
			$("<option value='157'>157</option>").appendTo(ctlChannel_ID);
			$("<option value='161'>161</option>").appendTo(ctlChannel_ID);
		}else if(vCountryRegionABand == 6){			
			$("<option value='36'>36</option>").appendTo(ctlChannel_ID);
			$("<option value='40'>40</option>").appendTo(ctlChannel_ID);
			$("<option value='44'>44</option>").appendTo(ctlChannel_ID);
			$("<option value='48'>48</option>").appendTo(ctlChannel_ID);
		}else if(vCountryRegionABand == 8){
			$("<option value='52'>52</option>").appendTo(ctlChannel_ID);
			$("<option value='56'>56</option>").appendTo(ctlChannel_ID);
			$("<option value='60'>60</option>").appendTo(ctlChannel_ID);
			$("<option value='64'>64</option>").appendTo(ctlChannel_ID);
		}else if(vCountryRegionABand == 9){			
			$("<option value='36'>36</option>").appendTo(ctlChannel_ID);
			$("<option value='40'>40</option>").appendTo(ctlChannel_ID);
			$("<option value='44'>44</option>").appendTo(ctlChannel_ID);
			$("<option value='48'>48</option>").appendTo(ctlChannel_ID);
			$("<option value='52'>52</option>").appendTo(ctlChannel_ID);
			$("<option value='56'>56</option>").appendTo(ctlChannel_ID);
			$("<option value='60'>60</option>").appendTo(ctlChannel_ID);
			$("<option value='64'>64</option>").appendTo(ctlChannel_ID);
			$("<option value='100'>100</option>").appendTo(ctlChannel_ID);
			$("<option value='104'>104</option>").appendTo(ctlChannel_ID);
			$("<option value='108'>108</option>").appendTo(ctlChannel_ID);
			$("<option value='112'>112</option>").appendTo(ctlChannel_ID);
			$("<option value='116'>116</option>").appendTo(ctlChannel_ID);
			$("<option value='132'>132</option>").appendTo(ctlChannel_ID);
			$("<option value='136'>136</option>").appendTo(ctlChannel_ID);
			$("<option value='140'>140</option>").appendTo(ctlChannel_ID);
			$("<option value='149'>149</option>").appendTo(ctlChannel_ID);
			$("<option value='153'>153</option>").appendTo(ctlChannel_ID);
			$("<option value='157'>157</option>").appendTo(ctlChannel_ID);
			$("<option value='161'>161</option>").appendTo(ctlChannel_ID);
			$("<option value='165'>165</option>").appendTo(ctlChannel_ID);
		}else if(vCountryRegionABand == 10){	
			$("<option value='36'>36</option>").appendTo(ctlChannel_ID);
			$("<option value='40'>40</option>").appendTo(ctlChannel_ID);
			$("<option value='44'>44</option>").appendTo(ctlChannel_ID);
			$("<option value='48'>48</option>").appendTo(ctlChannel_ID);
			$("<option value='149'>149</option>").appendTo(ctlChannel_ID);
			$("<option value='153'>153</option>").appendTo(ctlChannel_ID);
			$("<option value='157'>157</option>").appendTo(ctlChannel_ID);
			$("<option value='161'>161</option>").appendTo(ctlChannel_ID);
			$("<option value='165'>165</option>").appendTo(ctlChannel_ID);
		}else if(vCountryRegionABand == 11){
			$("<option value='36'>36</option>").appendTo(ctlChannel_ID);
			$("<option value='40'>40</option>").appendTo(ctlChannel_ID);
			$("<option value='44'>44</option>").appendTo(ctlChannel_ID);
			$("<option value='48'>48</option>").appendTo(ctlChannel_ID);
			$("<option value='52'>52</option>").appendTo(ctlChannel_ID);
			$("<option value='56'>56</option>").appendTo(ctlChannel_ID);
			$("<option value='60'>60</option>").appendTo(ctlChannel_ID);
			$("<option value='64'>64</option>").appendTo(ctlChannel_ID);
			$("<option value='100'>100</option>").appendTo(ctlChannel_ID);
			$("<option value='104'>104</option>").appendTo(ctlChannel_ID);
			$("<option value='108'>108</option>").appendTo(ctlChannel_ID);
			$("<option value='112'>112</option>").appendTo(ctlChannel_ID);
			$("<option value='116'>116</option>").appendTo(ctlChannel_ID);
			$("<option value='120'>120</option>").appendTo(ctlChannel_ID);
			$("<option value='149'>149</option>").appendTo(ctlChannel_ID);
			$("<option value='153'>153</option>").appendTo(ctlChannel_ID);
			$("<option value='157'>157</option>").appendTo(ctlChannel_ID);
			$("<option value='161'>161</option>").appendTo(ctlChannel_ID);
		}else{
			if(datas.WlanChan[1].SupportedChannelBandwidth == "20MHz")
			{
				$("<option value='36'>36</option>").appendTo(ctlChannel_ID);
				$("<option value='40'>40</option>").appendTo(ctlChannel_ID);
				$("<option value='44'>44</option>").appendTo(ctlChannel_ID);
				$("<option value='48'>48</option>").appendTo(ctlChannel_ID);
				$("<option value='52'>52</option>").appendTo(ctlChannel_ID);
				$("<option value='56'>56</option>").appendTo(ctlChannel_ID);
				$("<option value='60'>60</option>").appendTo(ctlChannel_ID);
				$("<option value='64'>64</option>").appendTo(ctlChannel_ID);
				$("<option value='149'>149</option>").appendTo(ctlChannel_ID);
				$("<option value='153'>153</option>").appendTo(ctlChannel_ID);
				$("<option value='157'>157</option>").appendTo(ctlChannel_ID);
				$("<option value='161'>161</option>").appendTo(ctlChannel_ID);
				$("<option value='165'>165</option>").appendTo(ctlChannel_ID);
			}
			if(datas.WlanChan[1].SupportedChannelBandwidth == "40MHz")
			{
				$("<option value='36'>36</option>").appendTo(ctlChannel_ID);
				$("<option value='40'>40</option>").appendTo(ctlChannel_ID);
				$("<option value='44'>44</option>").appendTo(ctlChannel_ID);
				$("<option value='48'>48</option>").appendTo(ctlChannel_ID);
				$("<option value='52'>52</option>").appendTo(ctlChannel_ID);
				$("<option value='56'>56</option>").appendTo(ctlChannel_ID);
				$("<option value='60'>60</option>").appendTo(ctlChannel_ID);
				$("<option value='64'>64</option>").appendTo(ctlChannel_ID);
				$("<option value='149'>149</option>").appendTo(ctlChannel_ID);
				$("<option value='153'>153</option>").appendTo(ctlChannel_ID);
				$("<option value='157'>157</option>").appendTo(ctlChannel_ID);
				$("<option value='161'>161</option>").appendTo(ctlChannel_ID);
				$("<option value='165'>165</option>").appendTo(ctlChannel_ID);
			}
			if(datas.WlanChan[1].SupportedChannelBandwidth == "80MHz")
			{
				$("<option value='36'>36</option>").appendTo(ctlChannel_ID);
				$("<option value='40'>40</option>").appendTo(ctlChannel_ID);
				$("<option value='44'>44</option>").appendTo(ctlChannel_ID);
				$("<option value='48'>48</option>").appendTo(ctlChannel_ID);
				$("<option value='52'>52</option>").appendTo(ctlChannel_ID);
				$("<option value='56'>56</option>").appendTo(ctlChannel_ID);
				$("<option value='60'>60</option>").appendTo(ctlChannel_ID);
				$("<option value='64'>64</option>").appendTo(ctlChannel_ID);
				$("<option value='149'>149</option>").appendTo(ctlChannel_ID);
				$("<option value='153'>153</option>").appendTo(ctlChannel_ID);
				$("<option value='157'>157</option>").appendTo(ctlChannel_ID);
				$("<option value='161'>161</option>").appendTo(ctlChannel_ID);
			}
		}
}

function authModeChange(select_id)
{
	if ( $("#"+select_id).val() == "None")
		{
			//if ( select_id == "encryption" )
			//{
			//	$(".pw_common").hide();
			//}
			//else
			if ( select_id == "encryption5g" )
			{
				$(".pw_5g").hide()
			}
			else
			{
				$(".pw_2g").hide();
			}
		}
		else
		{
			//if ( select_id == "encryption" )
			//{
			//	$(".pw_common").show();
			//}
			//else
			if ( select_id == "encryption5g" )
			{
				$(".pw_5g").show()
			}
			else//encryption2g
			{
				$(".pw_2g").show();
			}
		}		

}

function checkDualEnable()
{
	if ( $('#enable').is(":checked") )
	{
		
		$("#singleset").hide();
		$("#dualset").show();

	}
	else
	{
		$("#singleset").show();
		$("#dualset").hide();
	}
}
function initPages2g(initindex2g)
{
	var data = dataobj;
	if(data.WlanRepeater[0].SelectRadio =="2")
	{
		$("#ssid1").val(data.WlanBaseCfg[SSIDList.value-1].SSID);

		setCheckBoxValue("enabelSSID2g",data.WlanBaseCfg[SSIDList.value-1].Enable);
		//hide
		setCheckBoxValue("hide2g",data.WlanSecurity[SSIDList.value-1].SSIDAdvertisementEnabled == "1"  ? "0":"1" );

		//encription & password
		$("#encryption2g").val(data.WlanAuth[SSIDList.value-1].ModeEnabled);
		if ( data.WlanAuth[SSIDList.value-1].ModeEnabled == "None")
		{
			$(".pw_2g").hide();
		}
		else{
			$(".pw_2g").show();
		}
		if(data.WlanAuth[SSIDList.value-1].ModeEnabled.indexOf('WEP') > -1 ){
			$("#password2g").val(data.WlanAuth[SSIDList.value-1].WEPKey);
		}
		else{
			$("#password2g").val(data.WlanAuth[SSIDList.value-1].KeyPassphrase);
		}
	}
	else{
		$("#ssid1").val(data.WlanBaseCfg[initindex2g].SSID);
		//ssid enable
		setCheckBoxValue("enabelSSID2g",data.WlanBaseCfg[initindex2g].Enable);
		//hide
		setCheckBoxValue("hide2g",data.WlanSecurity[initindex2g].SSIDAdvertisementEnabled == "1"  ? "0":"1" );
		//encription & password

		$("#encryption2g").val(data.WlanAuth[initindex2g].ModeEnabled);

		if ( data.WlanAuth[initindex2g].ModeEnabled == "None")
		{
			$(".pw_2g").hide();
			//$(".pw_common").hide();
		}
		else{
			$(".pw_2g").show();
		}
		if(data.WlanAuth[initindex2g].ModeEnabled.indexOf('WEP') > -1 ){
			$("#password2g").val(data.WlanAuth[initindex2g].WEPKey);
		}
		else{
			$("#password2g").val(data.WlanAuth[initindex2g].KeyPassphrase);
		}
	}
	//power
	$("#power2").val(data.WlanChan[index2g].TransmitPower);
	//channel
	if ( data.WlanChan[index2g].AutoChannelEnable == "1" )
	{
		$("#channel2g").val("0");
	}
	else
	{
		$("#channel2g").val(data.WlanChan[index2g].Channel);
	}
	//bandwidth
	$("#bandwidth2g").val( getBandwidth(data,"2g") );
	initSelect();

}
function initPages5g(initindex5g){
	var data = dataobj;
	if(data.WlanRepeater[0].SelectRadio =="2")
	{
		$("#ssid5").val(data.WlanBaseCfg[SSIDList5G.value-1].SSID);

		setCheckBoxValue("enabelSSID5g",data.WlanBaseCfg[SSIDList5G.value-1].Enable);
		//hide
		setCheckBoxValue("hide5g",data.WlanSecurity[SSIDList5G.value-1].SSIDAdvertisementEnabled == "1"  ? "0":"1" );

		//encription & password
		$("#encryption5g").val(data.WlanAuth[SSIDList5G.value-1].ModeEnabled);
		if ( data.WlanAuth[SSIDList5G.value-1].ModeEnabled == "None")
		{
			$(".pw_5g").hide();
		}
		else{
			$(".pw_5g").show();
		}
		if(data.WlanAuth[SSIDList5G.value-1].ModeEnabled.indexOf('WEP') > -1 ){
			$("#password5g").val(data.WlanAuth[SSIDList5G.value-1].WEPKey);
		}
		else{
			$("#password5g").val(data.WlanAuth[SSIDList5G.value-1].KeyPassphrase);
		}
	}
	else{
		$("#ssid5").val(data.WlanBaseCfg[initindex5g].SSID);

		setCheckBoxValue("enabelSSID5g",data.WlanBaseCfg[initindex5g].Enable);
		//hide
		setCheckBoxValue("hide5g",data.WlanSecurity[initindex5g].SSIDAdvertisementEnabled == "1"  ? "0":"1" );

		//encription & password
		$("#encryption5g").val(data.WlanAuth[initindex5g].ModeEnabled);
		if ( data.WlanAuth[initindex5g].ModeEnabled == "None")
		{
			$(".pw_5g").hide();
		}
		else{
			$(".pw_5g").show();
		}
		if(data.WlanAuth[initindex5g].ModeEnabled.indexOf('WEP') > -1 ){
			$("#password5g").val(data.WlanAuth[initindex5g].WEPKey);
		}
		else{
			$("#password5g").val(data.WlanAuth[initindex5g].KeyPassphrase);
		}
	}
	//power
	$("#power5").val(data.WlanChan[index5g].TransmitPower);

	//channel
	if ( data.WlanChan[index5g].AutoChannelEnable == "1" )
	{
		$("#channel5g").val("0");
		//$("#channel5g_").val("0");
	}
	else
	{
		$("#channel5g").val(data.WlanChan[index5g].Channel);
		//$("#channel5g_").val(data.WlanChan[index5g].Channel);
	}
	//bandwidth
	$("#bandwidth5g").val( getBandwidth(data,"5g") );


	initSelect();
}