/*
Step1. 在uajax文件夹中对应的HTML文件中 拼接JSON数据，用于获取设备中的实时值
拼接注意使用JSON的格,使用 {} 包括所有的内容，请参考 nm_wifi_json.html
*/
// wan 连接参数开始
var connIdx = -1;
var old_connIdx = 0;

var wanNum = 0;
var wanlinkType = "-1";
var wanlinkTypeOld = "-1";
var linkTypeDhcp = "dhcp";
var linkTypeStatic = "Static";
var linkTypeBridge = "bridge";
var linkTypePPPoe = "pppoe";
var linkName = "eth4";
var interfaceLowerLayers="Device.Ethernet.Interface.5";
var defaultBrigde="eth4.88";
var ConnectionTypeOld= "";
var X_IPModeOld = "";
var X_CU_IPv6IPAddressOriginOld = "";
var wan_del_action = "";
var ssidIdx2g = "";
var ssidIdx5g = "";

var mesh_notice_msg = "检测到无线MESH功能已经开启，请关闭无线MESH功能后，再配置无线中继功能";
var relay_notice_msg = "提示：中继设置成功后，该路由器的网关地址将由X.X.X.1变更为X.X.X.2到X.X.X.254之间的一个地址";

var MannulFlag = 0;

if(window.location.href.indexOf("Rapid1")>-1){
    window.location.href="http://192.168.10.1/Rapid.htm"
}
var t = 5;
var tt = 10;
var show = 1;
var timer_to_show = 1;
// wan 连接参数结束
//无线参数开始
var authmode1,authmode5;
var WlanChanidx;
var index2g = 0;
var index5g = 1;
//无线参数结束

// wan 连接开始
function refer(){
    if(t==0) {

        location.href = "Rapid.htm";
        return;
    }
    if(show == 1)
    {
        document.getElementById('_L_wlrelay_show').innerHTML=""+t+"秒后扫描完成";
    }
    t--;
    setInterval("refer()",1000);
}
function refera(){
    if(tt==0) {

        location.href = "Rapid.htm";
        return;
    }
    if(show == 1)
    {
        document.getElementById('_L_wlrelay_show').innerHTML=""+tt+"秒后扫描完成";
    }
    t--;
    setInterval("refer()",1000);
}
function LoadSsid(ssidIdx)
{

    with(document.getElementById('form_internet'))
    {

        if(datas.WlanRepeater[0].ScanWifi == 1)
        {
            showhide("wifi_Relay_time",1);
            if(datas.WlanRepeater[0].Mode == 1 || datas.WlanRepeater[0].Mode == 2)
            {
                if(datas.scanresult[0] == undefined || datas.scanresult5g[0] == undefined )
                {
                    refer();
                }
            }
            if(datas.WlanRepeater[0].Mode == 0)
            {
                if(datas.scanresult[0] == undefined || datas.scanresult5g[0] == undefined )
                {
                    refera();
                }
            }
        }
        if(datas.WlanRepeater[0].ScanWifi == 2 )
        {
            if(datas.WlanRepeater[0].Mode == 1 || datas.WlanRepeater[0].Mode == 2)
            {
                if(datas.scanresult[0] == undefined || datas.scanresult5g[0] == undefined )
                {
                    refer();
                }
            }
            if(datas.WlanRepeater[0].Mode == 0)
            {
                if(datas.scanresult[0] == undefined || datas.scanresult5g[0] == undefined )
                {
                    refera();
                }
            }
        }
        if(datas.WlanRepeater[0].ScanWifi == 0)
        {
            if(datas.WlanRepeater[0].Enable == "1")
            {
                Enablewlrelay.checked = true;
            }
            else{
                Enablewlrelay.checked = false;
            }
            if(datas.WlanRepeater[0].Mode == "0")
            {
                WlanConnectBand.selectedIndex=2;
                showhide("wifi_Relay_Ssids",1);
                showhide("wifi_Relay_Ssids5g",1);
                // showhide('wifiRelayTable', 1);
                // showhide('wifiRelayTable5g', 1);
                showhide("wifi_Relay_Ssid2gPwd",1);
                showhide("wifi_Relay_Ssid5gPwd",1);
                $("#Wlan_Ssid2gpwd")[0].value = datas.WlanRepeater[0].Password;
                $("#Wlan_Ssid5gpwd")[0].value = datas.WlanRepeater[0].Password5G;
            }
            if(datas.WlanRepeater[0].Mode == "1")
            {
                WlanConnectBand.selectedIndex=0;
                showhide("wifi_Relay_Ssids",1);
                showhide("wifi_Relay_Ssid2gPwd",1);
                // showhide('wifiRelayTable', 1);
                $("#Wlan_Ssid2gpwd")[0].value = datas.WlanRepeater[0].Password;
            }
            if(datas.WlanRepeater[0].Mode == "2")
            {
                WlanConnectBand.selectedIndex=1;
                showhide("wifi_Relay_Ssids5g",1);
                showhide("wifi_Relay_Ssid5gPwd",1);
                // showhide('wifiRelayTable5g', 1);
                $("#Wlan_Ssid2gpwd")[0].value = datas.WlanRepeater[0].Password5G;
            }

            if(datas.WlanRepeater[0].Status == "Up")
            {
                $("#WlanConnectStatus")[0].innerHTML = "已连接";
            }
            else
            {
                $("#WlanConnectStatus")[0].innerHTML = "未连接";
            }

            if(datas.WlanRepeater[0].BackupedSelect == "1")
            {
                $("#WlanConnectSsid")[0].innerHTML = datas.WlanRepeater[0].SSID;
            }
            if(datas.WlanRepeater[0].BackupedSelect == "2")
            {
                $("#WlanConnectSsid")[0].innerHTML = datas.WlanRepeater[0].SSID5G;
            }
        }
        if(datas.WlanRepeater[0].ScanWifi == 0) {
            var strtable = '';
            var strtable5g = '';
            if (datas.scanresult[0] == undefined) {
            } else {
                if (datas.scanresult[0].length >= 1) {
                    for (var i = 0; i < datas.scanresult[0].length; i++) {
                        strtable += "<tr align='center'>\n";
                        strtable += "<td  class='table_title1_td' id=ssid_" + i + "_num >" + i + "</td>\n";
                        strtable += "<td  class='table_title1_td' id=ssid_" + i + "_name >" + datas.scanresult[0][i].SSID + "</td>\n";
                        strtable += "<td  class='table_title1_td' id=ssid_" + i + "_channel >" + datas.scanresult[0][i].Channel + "</td>\n";
                        strtable += "<td  class='table_title1_td' id=id=ssid_" + i + "_snr >" + datas.scanresult[0][i].SNR + "</td>\n";
                        strtable += "<td  class='table_title1_td' id=ssid_" + i + "_mac >" + datas.scanresult[0][i].BSSID + "</td>\n";
                        strtable += "<td  class='table_title1_td' id=ssid_" + i + "_security >" + datas.scanresult[0][i].Security + "</td>\n";
                        strtable += "<td  class='table_title1_td'><input type='button' onClick='editClick(\"" + datas.scanresult[0][i].BSSID + "\", \"" + i + "\")' value='连接'/></td>\n";
                        strtable += "</tr'>\n";

                        var tb = document.getElementById('wifiRelayTable');
                        tb.innerHTML = tb + strtable;
                    }
                    document.getElementById("wifiRelayTable").innerHTML = document.getElementById("wifiRelayTable").innerHTML.split("]")[1];
                }
                document.getElementById("wifi_Relay_Ssids").parentNode.parentNode.style.display ="";
                showhide('wifiRelayTable', 1);
            }
            if (datas.scanresult5g[0] == undefined) {
                ;
            } else {
                if (datas.scanresult5g[0].length >= 1) {
                    for (var i = 0; i < datas.scanresult5g[0].length; i++) {
                        strtable5g += "<tr align='center'>\n";
                        strtable5g += "<td  class='table_title1_td' id=ssid_" + i + "_num >" + i + "</td>\n";
                        strtable5g += "<td  class='table_title1_td' id=ssid_" + i + "_name >" + datas.scanresult5g[0][i].SSID + "</td>\n";
                        strtable5g += "<td  class='table_title1_td' id=ssid_" + i + "_channel >" + datas.scanresult5g[0][i].Channel + "</td>\n";
                        strtable5g += "<td  class='table_title1_td' id=id=ssid_" + i + "_snr >" + datas.scanresult5g[0][i].SNR + "</td>\n";
                        strtable5g += "<td  class='table_title1_td' id=ssid_" + i + "_mac >" + datas.scanresult5g[0][i].BSSID + "</td>\n";
                        strtable5g += "<td  class='table_title1_td' id=ssid_" + i + "_security >" + datas.scanresult5g[0][i].Security + "</td>\n";
                        strtable5g += "<td  class='table_title1_td'><input type='button' onClick='editClick5g(\"" + datas.scanresult5g[0][i].BSSID + "\", \"" + i + "\")' value='连接'/></td>\n";
                        strtable5g += "</tr'>\n";

                        var tb = document.getElementById('wifiRelay5gTable');
                        tb.innerHTML = tb + strtable5g;
                    }
                    document.getElementById("wifiRelay5gTable").innerHTML = document.getElementById("wifiRelay5gTable").innerHTML.split("]")[1];
                }
                document.getElementById("wifi_Relay_Ssids5g").parentNode.parentNode.style.display ="";
                showhide('wifiRelay5gTable', 1);
            }
        }
        if(datas.WlanRepeater[0].Enable == 0)
        {
            setData2HTML("WlanConnectStatus", "");
        }
    }
}
function CheckSsidPwd()
{
    with(document.getElementById('form_internet'))
    {
        if(Ssid2gPwd.value == '')
        {
            alert("请输入无线密码");
            return false;
        }
        if(Ssid5gPwd.value == '')
        {
            alert("请输入无线密码");
            return false;
        }
    }
    return true;
}
function editClick(bssid,ssidIdx)
{
    with(document.getElementById('form_internet'))
    {
        Ssid2gName.disabled = 1;
    }
    document.getElementById("Wlan_Ssid2gname").value=wifiRelayTable.children[0].children[ssidIdx].children[1].innerText;
    ssidIdx2g =ssidIdx;
    if(wifiRelayTable.children[0].children[ssidIdx].children[5].innerText =="none")
    {
        showhide('wifi_Relay_Ssid2gPwd', 0);
    }
    else{
        if(document.getElementById("Wlan_Ssid2gpwd").value == "")
        {
            alert("请输入2.4G无线密码,并点击确定按钮用于连接！");
        }
    }

}
function editClick5g(bssid,ssidIdx)
{
    with(document.getElementById('form_internet'))
    {
        Ssid5gName.disabled = 1;
    }
    document.getElementById("Wlan_Ssid5gname").value=wifiRelay5gTable.children[0].children[ssidIdx].children[1].innerText;
    ssidIdx5g =ssidIdx;
    if(wifiRelay5gTable.children[0].children[ssidIdx].children[5].innerText =="none")
    {
        showhide('wifi_Relay_Ssid5gPwd', 0);
    }
    else{
        if(document.getElementById("Wlan_Ssid5gpwd").value == "")
        {
            alert("请输入5G无线密码,并点击确定按钮用于连接！");
            //		return 0;
        }
    }
}
function showHide_wlrelay()
{
    with(document.getElementById('form_internet'))
    {
        if(ConnectionType.value == 'wl_relay')
        {
            showhide('WlanEnable', 1);
            showhide('wifi_Relay_Status', 1);
            showhide('wifi_Relay_Ssid', 1);
            showhide('wifi_Relay_band', 1);
            showhide('NW_Basic_Button', 0);
            if(datas.WlanRepeater[0].Mode == "0")
            {
                WlanConnectBand.selectedIndex=2;
                showhide("wifi_Relay_Ssid2gNmae",1);
                showhide("wifi_Relay_Ssid2gPwd",1);
                showhide("wifi_Relay_Ssid5gNmae",1);
                showhide("wifi_Relay_Ssid5gPwd",1);
            }
            if(datas.WlanRepeater[0].Mode == "1")
            {
                WlanConnectBand.selectedIndex=0;
                showhide("wifi_Relay_Ssid2gNmae",1);
                showhide("wifi_Relay_Ssid2gPwd",1);
                showhide("wifi_Relay_Ssid5gNmae",0);
                showhide("wifi_Relay_Ssid5gPwd",0);
            }
            if(datas.WlanRepeater[0].Mode == "2")
            {
                WlanConnectBand.selectedIndex=1;
                showhide("wifi_Relay_Ssid2gNmae",0);
                showhide("wifi_Relay_Ssid2gPwd",0);
                showhide("wifi_Relay_Ssid5gNmae",1);
                showhide("wifi_Relay_Ssid5gPwd",1);
            }

        }
        else
        {
            showhide('WlanEnable', 0);
            showhide('wifi_Relay_Status', 0);
            showhide('wifi_Relay_Ssid', 0);
            showhide('wifi_Relay_band', 0);
            showhide('wifi_Relay_Ssid2gPwd', 0);
            showhide('wifi_Relay_Ssid2gNmae', 0);
            showhide('wifi_Relay_Ssid5gPwd', 0);
            showhide('wifi_Relay_Ssid5gNmae', 0);
            showhide('NW_Basic_Button', 0);
            showhide('wifi_Relay_time', 0);
            showhide('wifiRelayTable', 0);
            showhide('wifiRelay5gTable', 0);
            showhide('wifi_Relay_Ssids', 0);
            showhide('wifi_Relay_Ssids5g', 0);
        }
    }

}
function showHide_IPv4_AddressingType()
{
    with(document.getElementById('form_internet'))
    {
        if(X_IPMode.value != 2 && ConnectionType.value == 'IP_Routed' && ConnectionMode.value == 'IPoE')
        {
            showhide('div_IPv4_AddressingType', 1);
        }
        else
        {
            showhide('div_IPv4_AddressingType', 0);
        }
    }
}
function showHide_ConnectionModeAndSrvList()
{
    with(document.getElementById('form_internet'))
    {
        if(ConnectionType.value == 'IP_Routed')
        {
            showhide('div_ConnectionMode', 1);
        }
        else
        {
            showhide('div_ConnectionMode', 0);
        }

        try
        {
            old_X_CU_ServiceList = X_CU_ServiceList.value;
        }
        catch(e)
        {

        }

    }
}
function showHide_ipv4_info()
{
    with(document.getElementById('form_internet'))
    {
        if(X_IPMode.value != 2 && ConnectionType.value == 'IP_Routed' && ConnectionMode.value == 'IPoE')
        {
            showhide('div_ipv4_info', 1);
        }
        else
        {
            showhide('div_ipv4_info', 0);
        }
    }

}
function showHide_pppinfo()
{
    with(document.getElementById('form_internet'))
    {
        if(ConnectionType.value == 'IP_Routed' && ConnectionMode.value == 'PPPoE')
        {
            showhide('div_Username', 1);
            showhide('div_Password', 1);
        }
        else
        {
            showhide('div_Username', 0);
            showhide('div_Password', 0);
        }
    }

}
function showHide_static_ipv4()
{
    with(document.getElementById('form_internet'))
    {
        if(X_IPMode.value != 2 && ConnectionType.value == 'IP_Routed' && ConnectionMode.value == 'IPoE' && AddressingType.value== 'Static')
        {
            showhide('div_IPWanInterface', 1);
            if(datas.EthernetInterface.length == 3)
            {
                IPWanInterface.length =4;
            }
            showhide('div_IPAddress', 1);
            showhide('div_SubnetMask', 1);
            showhide('div_GatewayIPAddress', 1);
            showhide('div_DNSServers_pri', 1);
            showhide('div_DNSServers_sec', 1);
        }
        else
        {
            showhide('div_IPWanInterface', 0);
            showhide('div_IPAddress', 0);
            showhide('div_SubnetMask', 0);
            showhide('div_GatewayIPAddress', 0);
            showhide('div_DNSServers_pri', 0);
            showhide('div_DNSServers_sec', 0);
        }
    }
}

function showHide_ds_lite()
{
    showhide('div_ds_lite', 0);
}

function showHide_ipv6_route()
{
    with(document.getElementById('form_internet'))
    {
        if(X_IPMode.value >= 2 && ConnectionType.value == 'IP_Routed')
        {
            showhide('_L_ipv6_info', 1);
            showhide('div_X_CU_IPv6IPAddressOrigin', 1);
            showhide('div_X_CU_IPv6PrefixOrigin', 1);
            showhide('div_ipv6_info', 1);
            //初始化ipv6地址获取方式
            if(X_CU_IPv6IPAddressOrigin.selectedIndex == "-1")
            {
                X_CU_IPv6IPAddressOrigin.value="AutoConfigured";
            }
        }
        else
        {
            showhide('_L_ipv6_info', 0);
            showhide('div_X_CU_IPv6IPAddressOrigin', 0);
            showhide('div_X_CU_IPv6PrefixOrigin', 0);
            showhide('div_ipv6_info', 0);
            // showhide('wifi_Relay_Ssids', 0);
            // showhide('wifi_Relay_Ssids5g', 0);
        }
    }
}

function showHide_static_ipv6()
{
    with(document.getElementById('form_internet'))
    {
        if( X_IPMode.value >= 2 && X_CU_IPv6IPAddressOrigin.value == 'Static' && ConnectionType.value == 'IP_Routed')
        {
            showhide('div_X_CU_IPv6IPAddress', 1);
            showhide('div_X_CU_DefaultIPv6Gateway', 1);
            showhide('div_X_CU_IPv6DNSServers_Mode', 1);
            showhide('div_X_CU_IPv6DNSServers_pri', 1);
            showhide('div_X_CU_IPv6DNSServers_sec', 1);
            showhide('div_static_ipv6', 1);
//added by xukeming 2019.10.2 begin
            showhide('div_X_CU_IPv6PrefixOrigin', 0);
            // showhide('div_X_CU_IPv6Prefix', 0);
//added by xukeming 2019.10.2 end
        }
        else
        {
            showhide('div_static_ipv6', 0);
            showhide('div_X_CU_IPv6IPAddress', 0);
            showhide('div_X_CU_DefaultIPv6Gateway', 0);
            showhide('div_X_CU_IPv6DNSServers_Mode', 0);
            showhide('div_X_CU_IPv6DNSServers_pri', 0);
            showhide('div_X_CU_IPv6DNSServers_sec', 0);
            if(ConnectionType.selectedIndex == 1 && X_IPMode.selectedIndex != 0)
            {
                showhide('div_X_CU_IPv6PrefixOrigin', 1);
            }
            else{
                showhide('div_X_CU_IPv6PrefixOrigin', 0);
            }
        }
    }
}

function showHide_IPv6SitePrefix()
{
    with(document.getElementById('form_internet'))
    {
        if( X_IPMode.value >= 2 && X_CU_IPv6PrefixOrigin.value == 'Static' && ConnectionType.value == 'IP_Routed' )
        {
            if (X_CU_IPv6IPAddressOrigin.value != 'Static')
            {
                //WAN侧不需要设置静态前缀,所以把该选项隐藏
                //showhide('div_X_CU_IPv6Prefix', 1);
            }
        }
        else
        {
            // showhide('div_X_CU_IPv6Prefix', 0);
        }
    }
}

function showHide_X_CU_IPv6PrefixOrigin()
{
    with(document.getElementById('form_internet'))
    {
        if (datas.wanInfo[0].IPv6Enable == 1 && datas.wanInfo[0].wanAddr6Type != 'Static' )
        {
            if(datas.wanInfo[0].ntwkPrtcl =="13"){
                showhide('div_X_CU_IPv6PrefixOrigin', 0);
            }
            else{
                showhide('div_X_CU_IPv6PrefixOrigin', 1);
            }

        }
        else{
            showhide('div_X_CU_IPv6PrefixOrigin', 0);
        }
    }
}
function setDisable_NAT(elemSelectedIndex)
{
    with(document.getElementById('form_internet'))
    {
        if(ConnectionType.value == 'IP_Routed')
        {
            NATEnabled.checked = true;
            X_BROADCOM_COM_FullconeNATEnabled.checked = false;
            NATEnabled.disabled = false;
            X_BROADCOM_COM_FullconeNATEnabled.disabled = false;
        }
        else
        {
            NATEnabled.checked = false;
            X_BROADCOM_COM_FullconeNATEnabled.checked = false;
            NATEnabled.disabled = true;
            X_BROADCOM_COM_FullconeNATEnabled.disabled = true;
        }
    }
}
function setDisable_NAT(elemName)
{
    with(document.getElementById('form_internet'))
    {
        if(ConnectionType.value == 'IP_Routed')
        {
            if(elemName != 'ALL')
            {
                NATEnabled.checked = true;
                X_BROADCOM_COM_FullconeNATEnabled.checked = false;
            }
            NATEnabled.disabled = false;
            X_BROADCOM_COM_FullconeNATEnabled.disabled = false;
        }
        else
        {
            if(elemName != 'ALL')
            {
                NATEnabled.checked = false;
                X_BROADCOM_COM_FullconeNATEnabled.checked = false;
            }
            NATEnabled.disabled = true;
            X_BROADCOM_COM_FullconeNATEnabled.disabled = true;
        }
    }
}
function setDisable_DHCP_Enable(elemName)
{
    with(document.getElementById('form_internet'))
    {
        if(X_CU_ServiceList.value.indexOf('OTHER') != -1)
        {
            if(elemName != 'ALL')
            {
                X_CU_LanInterface__DHCPEnable.checked = false;
            }
            /* X_CU_LanInterface__DHCPEnable.disabled = false; */
        }
        else
        {
            if(elemName != 'ALL')
            {
                X_CU_LanInterface__DHCPEnable.checked = true;
            }
            /* X_CU_LanInterface__DHCPEnable.disabled = true; */
        }
    }
}
function isExistsEnableWlrelay()
{
    var isWlrelay = 0;

    if(datas.WlanRepeater[0].Enable == 1 || datas.WlanRepeaterStats[0].WebStayReapter == 1)
    {
        isWlrelay = 1;
    }
    return isWlrelay;
}
function isExistsEnableBridge()
{
    var isBridge = 0;

    if(datas.wanInfo[0].ntwkPrtcl == 13)
    {
        isBridge = 1;
    }
    return isBridge;
}
function isExistsDhcpv4()
{
    var isDhcpv4 = 0;
    if(datas.wanInfo[0].ntwkPrtcl == 11)
    {
        isDhcpv4 = 1;
    }
    return isDhcpv4;
}
function isExistsIpv4Static()
{
    var isIpv4Static = 0;
    if(datas.wanInfo[0].ntwkPrtcl == 10)
    {
        isIpv4Static =1;
    }
    return isIpv4Static;
}
function isExistsPPPOE()
{
    var isPPPOE = 0;
    if(datas.wanInfo[0].ntwkPrtcl == 12)
    {
        isPPPOE = 1;
    }
    return isPPPOE;
}
function ethernetLink(submitForm,webAction)
{
    var delinstance = datas.wanInfo[0].fullPath.split('.')[2];
    switch(webAction)
    {
        case 'add':
            submitForm.appendChild(widget.createNewElem('a', webAction));
            submitForm.appendChild(widget.createNewElem('x', "Device.WanInfo.1."));
            break;
        case 'del':
            submitForm.appendChild(widget.createNewElem('a', webAction));
            submitForm.appendChild(widget.createNewElem('x', "Device.WanInfo."+delinstance+"."));
            break;
        case 'set':
            submitForm.appendChild(widget.createNewElem('a', webAction));
            submitForm.appendChild(widget.createNewElem('x', datas.wanInfo[0].fullPath));
            break;
    }
}
function ipInterface(submitForm,webAction,connectionType)
{
    var LowerLayers = "";
    var i = 0, j = 0;
    var fullPath = "";
    var X_BROADCOM_COM_IGMP_SOURCEEnabled = 0;
    var X_BROADCOM_COM_BridgeService = 0;
    var X_BROADCOM_COM_BridgeName = "";
    if(connectionType == "IPOE")
    {

    }else if(connectionType == "PPPOE")
    {

    }else if(connectionType == "BRIDGE")
    {

    }

    with(document.getElementById('form_internet'))
    {
        switch(webAction)
        {
            case 'add':
                if(X_IPMode.value == 1 || X_IPMode.value == 3)
                {
                    submitForm.appendChild(widget.createNewElem('IPv4Enable', 1));
                }
                if(X_IPMode.value == 2 || X_IPMode.value == 3)
                {
                    submitForm.appendChild(widget.createNewElem('IPv6Enable', 1));
                }
                if (connectionType == "BRIDGE")
                {
                    submitForm.appendChild(widget.createNewElem('enblFirewall', 0));
                }
                else
                {
                    submitForm.appendChild(widget.createNewElem('enblFirewall', 1));
                }
                break;
            case 'del':

                break;
            case 'set':
                if(X_IPMode.value == 1)
                {
                    submitForm.appendChild(widget.createNewElem('IPv4Enable', 1));
                    submitForm.appendChild(widget.createNewElem('IPv6Enable', 0));
                }
                if(X_IPMode.value == 2)
                {
                    submitForm.appendChild(widget.createNewElem('IPv4Enable', 0));
                    submitForm.appendChild(widget.createNewElem('IPv6Enable', 1));
                }
                if(X_IPMode.value == 3)
                {
                    submitForm.appendChild(widget.createNewElem('IPv4Enable', 1));
                    submitForm.appendChild(widget.createNewElem('IPv6Enable', 1));
                }
                if(connectionType != "BRIDGE")
                {

                }
                break;
        }
    }
}
function natInterfaceSetting(submitForm,webAction)
{
    switch(webAction)
    {
        case 'add':
            submitForm.appendChild(widget.createNewElem('enblNat', 1));
            submitForm.appendChild(widget.createNewElem('enblFullcone', 1));
            break;
        case 'del':
            break;
        case 'set':
            break;
    }
}
function ipInterfaceIPv4Address(submitForm,webAction)
{

    with(document.getElementById('form_internet'))
    {
        switch(webAction)
        {
            case 'add':
                submitForm.appendChild(widget.createNewElem('L2IfnameToWan', IPWanInterface.value));
                submitForm.appendChild(widget.createNewElem('wanIpAddress', IPAddress.value));
                submitForm.appendChild(widget.createNewElem('wanSubnetMask', SubnetMask.value));
                break;
            case 'del':
                break;
            case 'set':
                submitForm.appendChild(widget.createNewElem('L2IfnameToWan', IPWanInterface.value));
                submitForm.appendChild(widget.createNewElem('wanIpAddress', IPAddress.value));
                submitForm.appendChild(widget.createNewElem('wanSubnetMask', SubnetMask.value));
                break;
        }
    }
}
function routerIPv4Forwarding(submitForm,webAction)
{
    with(document.getElementById('form_internet'))
    {
        switch(webAction)
        {
            case 'add':
                submitForm.appendChild(widget.createNewElem('wanIntfGateway', GatewayIPAddress.value));
                break;
            case 'del':
                break;
            case 'set':
                submitForm.appendChild(widget.createNewElem('wanIntfGateway', GatewayIPAddress.value));
                break;
        }
    }
}
function dnsServer(submitForm,webAction, ipmode)
{
    var i = 0 , j = 0;
    var dnsServer = "";
    var fullPath = "";
    var Interface ="Device.IP.Interface.1." ;
    var found = 0;

    if(datas.wanInfo[0].fullPath == "")
    {
        ;
    }
    else{
        if ((datas.wanInfo[0].dns6Pri.indexOf(":") != -1) && ('Static' == datas.wanInfo[0].wanAddr6Type))
        {
            found = 1;
            if (('add' == webAction) && (ipmode == "ipv6"))
            {
                webAction = 'set';
            }
        }
    }


    if ((0 == found) && (ipmode == "ipv6"))
    {
        webAction = 'add';
    }
    with(document.getElementById('form_internet'))
    {
        switch(webAction)
        {
            case 'add':
                if(ipmode == "ipv4")
                {
                    submitForm.appendChild(widget.createNewElem('dnsPrimary', DNSServers_pri.value));
                    submitForm.appendChild(widget.createNewElem('dnsSecondary', DNSServers_sec.value));
                }else if(ipmode == "ipv6")
                {
                    submitForm.appendChild(widget.createNewElem('dns6Pri', X_CU_IPv6DNSServers_pri.value));
                    submitForm.appendChild(widget.createNewElem('dns6Sec', X_CU_IPv6DNSServers_sec.value));
                }

                break;
            case 'del':

                break;
            case 'set':
                if(ipmode == "ipv4")
                {
                    submitForm.appendChild(widget.createNewElem('dnsPrimary', DNSServers_pri.value));
                    submitForm.appendChild(widget.createNewElem('dnsSecondary', DNSServers_sec.value));
                }else if(ipmode == "ipv6")
                {
                    submitForm.appendChild(widget.createNewElem('dns6Pri', X_CU_IPv6DNSServers_pri.value));
                    submitForm.appendChild(widget.createNewElem('dns6Sec', X_CU_IPv6DNSServers_sec.value));
                }
                break;
        }
    }
}
function pppInterface(submitForm,webAction)
{
    with(document.getElementById('form_internet'))
    {
        switch(webAction)
        {
            case 'add':
                submitForm.appendChild(widget.createNewElem('pppUserName', Username.value));
                submitForm.appendChild(widget.createNewElem('pppPassword', Password.value));
                break;
            case 'del':
                break;
            case 'set':
                submitForm.appendChild(widget.createNewElem('pppUserName', Username.value));
                submitForm.appendChild(widget.createNewElem('pppPassword', Password.value));
                break;
        }
    }
}
function bridgePortDefault(submitForm,webAction, act)
{
    var i = 0;
    var fullPath = "";
    switch(webAction)
    {
        case 'add':
            break;
        case 'del':
            break;
        case 'set':
            submitForm.appendChild(widget.createNewElem('a', webAction));
            submitForm.appendChild(widget.createNewElem('x', datas.wanInfo[0].fullPath));
            submitForm.appendChild(widget.createNewElem('ntwkPrtcl', "13"));
            with(document.getElementById('form_internet'))
            {
                var ipv4enable = '0';
                var ipv6enable = '0';
                if (0x01 == (X_IPMode.value & 0x01))
                {
                    ipv4enable = '1';
                }

                if (0x02 == (X_IPMode.value & 0x02))
                {
                    ipv6enable = '1';
                }

                submitForm.appendChild(widget.createNewElem('IPv4Enable', ipv4enable));
                submitForm.appendChild(widget.createNewElem('IPv6Enable', ipv6enable));
            }
    }
}
function dhcpv6Client(submitForm,webAction,connectionType)
{
    with(document.getElementById('form_internet'))
    {
        switch(webAction)
        {
            case 'add':
                if(X_CU_IPv6IPAddressOrigin.value == "DHCPv6")
                {
                    submitForm.appendChild(widget.createNewElem('wanAddr6Type', X_CU_IPv6IPAddressOrigin.value));
                    submitForm.appendChild(widget.createNewElem('dhcp6cForAddr', 1));
                }else
                {
                    submitForm.appendChild(widget.createNewElem('wanAddr6Type', X_CU_IPv6IPAddressOrigin.value));
                    submitForm.appendChild(widget.createNewElem('dhcp6cForAddr', 0));

                }
                if(X_CU_IPv6PrefixOrigin.value == "PrefixDelegation")
                {
                    submitForm.appendChild(widget.createNewElem('dhcp6cForPd', 1));
                }else
                {
                    submitForm.appendChild(widget.createNewElem('dhcp6cForPd', 0));
                }
                break;
            case 'del':
                if(datas.dhcpv6ClientList[0].fullPath != "")
                {
                }
                break;
            case 'set':
                if(X_CU_IPv6IPAddressOrigin.value == "DHCPv6")
                {
                    submitForm.appendChild(widget.createNewElem('wanAddr6Type', X_CU_IPv6IPAddressOrigin.value));
                    submitForm.appendChild(widget.createNewElem('dhcp6cForAddr', 1));
                }else
                {
                    submitForm.appendChild(widget.createNewElem('wanAddr6Type', X_CU_IPv6IPAddressOrigin.value));
                    submitForm.appendChild(widget.createNewElem('dhcp6cForAddr', 0));
                }
                if(X_CU_IPv6PrefixOrigin.value == "PrefixDelegation")
                {
                    submitForm.appendChild(widget.createNewElem('dhcp6cForPd', 1));
                }else
                {
                    submitForm.appendChild(widget.createNewElem('dhcp6cForPd', 0));
                }
                break;
        }
    }
}
function WaninterfaceIPv6(submitForm,webAction,connectionType)
{
    with(document.getElementById('form_internet'))
    {
        switch(webAction)
        {
            case 'add':
                if(X_CU_IPv6IPAddressOrigin.value == "Static")
                {
                    submitForm.appendChild(widget.createNewElem('wanAddr6Type', X_CU_IPv6IPAddressOrigin.value));
                    submitForm.appendChild(widget.createNewElem('wanAddr6', X_CU_IPv6IPAddress.value));
                    submitForm.appendChild(widget.createNewElem('dns6Type', "Static"));
                    submitForm.appendChild(widget.createNewElem('wanGtwy6', X_CU_DefaultIPv6Gateway.value));
                    submitForm.appendChild(widget.createNewElem('dns6Pri', X_CU_IPv6DNSServers_pri.value));
                    submitForm.appendChild(widget.createNewElem('dns6Sec', X_CU_IPv6DNSServers_sec.value));
                }
                break;
            case 'del':
                break;
            case 'set':
                if(X_CU_IPv6IPAddressOrigin.value == "Static")
                {
                    submitForm.appendChild(widget.createNewElem('wanAddr6Type', X_CU_IPv6IPAddressOrigin.value));
                    submitForm.appendChild(widget.createNewElem('wanAddr6', X_CU_IPv6IPAddress.value));
                    submitForm.appendChild(widget.createNewElem('dns6Type', "Static"));
                    submitForm.appendChild(widget.createNewElem('wanGtwy6', X_CU_DefaultIPv6Gateway.value));
                    submitForm.appendChild(widget.createNewElem('dns6Pri', X_CU_IPv6DNSServers_pri.value));
                    submitForm.appendChild(widget.createNewElem('dns6Sec', X_CU_IPv6DNSServers_sec.value));
                }
                break;
        }
    }
}
function ipInterface_set_enable(submitForm,connectionType,enable)
{
}
function wanConnChanged()
{
    with(document.getElementById('form_internet'))
    {
        setWanConnInfo();
        control_elements('ALL');
        if(datas.WlanRepeater[0].Enable == 1 || datas.WlanRepeaterStats[0].WebStayReapter == 1)
        {
            document.getElementById("WanConnectMode_select").selectedIndex =2;
            showhide('div_X_IPMode', 0);
            showhide('div_ConnectionMode', 0);
            showhide('_L_ipv6_info', 0);
            showhide('div_X_CU_IPv6IPAddressOrigin', 0);
            showhide('div_X_CU_IPv6IPAddress', 0);
            showhide('div_X_CU_DefaultIPv6Gateway', 0);
            showhide('div_X_CU_IPv6DNSServers_Mode', 0);
            showhide('div_X_CU_IPv6DNSServers_pri', 0);
            showhide('div_X_CU_IPv6DNSServers_sec', 0);
            showhide('div_ipv4_info', 0);
            showhide('div_Username', 0);
            showhide('div_Password', 0);
            showhide('div_IPv4_AddressingType', 0);
            showhide('div_X_CU_IPv6PrefixOrigin', 0);
            showhide('submitwancfg', 0);
        }
    }
}
function setWanConnInfo()
{
    var dnsSrv = '';
    var i = 0, j = 0;
    var _ipmode = 1;
    var ipv6IPAddressOrigin = "AutoConfigured";
    var ipv6IPAddressIndex = 0;
    var ipv6PrefixOrigin = "PrefixDelegation";
    with(document.getElementById('form_internet'))
    {

        if(datas.wanInfo[0].IPv4Enable == 1 && datas.wanInfo[0].IPv6Enable == 1 )
        {
            _ipmode = 3;
        }else if(datas.wanInfo[0].IPv4Enable == 1 && datas.wanInfo[0].IPv6Enable == 0 )
        {
            _ipmode = 1;
        }else if(datas.wanInfo[0].IPv4Enable == 0 && datas.wanInfo[0].IPv6Enable == 1 )
        {
            _ipmode = 2;
        }

        X_IPMode.value = _ipmode;

        if(datas.wanInfo[0].dhcp6cForAddr == '1')
        {
            ipv6IPAddressOrigin = "DHCPv6";
        }
        else if(datas.wanInfo[0].dhcp6cForAddr == '0')
        {
            ipv6IPAddressOrigin = "AutoConfigured";
        }
        else{
        }
        if ('Static' == datas.wanInfo[0].wanAddr6Type)
        {
            ipv6IPAddressOrigin = 'Static';
            X_CU_IPv6IPAddress.value = datas.wanInfo[0].wanAddr6;
            X_CU_DefaultIPv6Gateway.value = datas.wanInfo[0].wanGtwy6;
            X_CU_IPv6DNSServers_pri.value = datas.wanInfo[0].dns6Pri;
            X_CU_IPv6DNSServers_sec.value = datas.wanInfo[0].dns6Sec;
        }

        //WAN侧不需要设置静态前缀,LAN页面有专门的设置
        //X_CU_IPv6PrefixOrigin.value = ipv6PrefixOrigin;
        X_CU_IPv6PrefixOrigin.value= 'PrefixDelegation';
        X_CU_IPv6IPAddressOrigin.value = ipv6IPAddressOrigin;


        switch (wanlinkType)
        {
            case linkTypeDhcp:
                ConnectionMode.value = "IPoE";
                ConnectionType.value = "IP_Routed";
                showhide('div_ipv4_info', 1);
                AddressingType.value = "DHCP";
                break;
            case linkTypeStatic:
                ConnectionMode.value = "IPoE";
                ConnectionType.value = "IP_Routed";
                showhide('div_ipv4_info', 1);
                AddressingType.value = "Static";
                if(datas.EthernetInterface.length == 3)
                {
                    IPWanInterface.length =4;
                }

                IPWanInterface.value = datas.wanInfo[0].L2IfnameToWan;
                IPAddress.value = datas.wanInfo[0].wanIpAddress;
                SubnetMask.value = datas.wanInfo[0].wanSubnetMask;
                GatewayIPAddress.value = datas.wanInfo[0].wanIntfGateway;
                DNSServers_pri.value = datas.wanInfo[0].dnsPrimary;
                DNSServers_sec.value = datas.wanInfo[0].dnsSecondary;

                break;
            case linkTypePPPoe:
                ConnectionMode.value = "PPPoE";
                ConnectionType.value = "IP_Routed";
                Username.value = datas.wanInfo[0].pppUserName;
                Password.value = datas.wanInfo[0].pppPassword;
                showhide('div_ipv4_info', 0);
                break;
            case linkTypeBridge:
                ConnectionType.value = "PPPoE_Bridged";
                showhide('div_X_IPMode', 0);
                showhide('div_ipv4_info', 0);
                break;
        }
    }
}
function control_elements(elemName)
{
    if(elemName == 'ALL' || elemName == 'X_IPMode' || elemName == 'ConnectionType' || elemName == 'ConnectionMode')
        showHide_IPv4_AddressingType();
    if(elemName == 'ALL' || elemName == 'ConnectionType')
    {
        showHide_ConnectionModeAndSrvList();
    }
    if(elemName == 'ALL' || elemName == 'X_IPMode' || elemName == 'ConnectionType' || elemName == 'ConnectionMode')
        showHide_ipv4_info();
    if(elemName == 'ALL' || elemName == 'ConnectionMode' || elemName == 'ConnectionType')
        showHide_pppinfo();
    if(elemName == 'ALL' || elemName == 'X_IPMode' || elemName == 'ConnectionType' || elemName == 'ConnectionMode' || elemName == 'AddressingType')
        showHide_static_ipv4();
    if(elemName == 'ALL' || elemName == 'X_IPMode' || elemName == 'ConnectionType' || elemName == 'X_CU_ServiceList' || elemName == 'X_CU_Dslite_Enable' || elemName == 'X_CU_AftrMode')
        if(elemName == 'ALL' || elemName == 'X_IPMode' || elemName == 'ConnectionType')
            showHide_ipv6_route();
    if(elemName == 'ALL' || elemName == 'X_IPMode' || elemName == 'ConnectionType' ||  elemName == 'X_CU_IPv6IPAddressOrigin')
        showHide_static_ipv6();
    if(elemName == 'ALL' || elemName == 'X_IPMode' || elemName == 'ConnectionType' ||  elemName == 'X_CU_IPv6PrefixOrigin' )
        showHide_IPv6SitePrefix();
    if(elemName == 'ALL' || elemName == 'X_CU_ServiceList' || elemName == 'ConnectionType')
        setDisable_NAT(elemName);
    if(elemName == 'ALL' || elemName == 'X_CU_ServiceList')
        setDisable_DHCP_Enable(elemName);
    if(elemName == 'ALL' || elemName == 'X_BROADCOM_COM_VlanMuxID')
        ;
    if(elemName == 'ALL' || elemName == 'X_IPMode' || elemName == 'ConnectionType' ||  elemName == 'X_CU_ServiceList')
        if(elemName == 'ALL' ||  elemName == 'X_CU_ServiceList')
            showHide_X_CU_IPv6PrefixOrigin();

    if( elemName == 'ALL') 	old_connIdx = connIdx;

    if( elemName == 'ConnectionMode')
    {
        with(document.getElementById('form_internet'))
        {
            if(ConnectionMode.value == 'PPPoE' && X_IPMode.value >1){
                X_CU_IPv6IPAddressOrigin.length =2;
                showhide('div_X_CU_IPv6IPAddress', 0);
                showhide('div_X_CU_DefaultIPv6Gateway', 0);
                showhide('div_X_CU_IPv6DNSServers_Mode', 0);
                showhide('div_X_CU_IPv6DNSServers_pri', 0);
                showhide('div_X_CU_IPv6DNSServers_sec', 0);
                showhide('div_X_CU_IPv6PrefixOrigin', 1);
            }
            if(ConnectionMode.value == 'IPoE')
            {
                X_CU_IPv6IPAddressOrigin.length =3;
                X_CU_IPv6IPAddressOrigin[2].value="Static";
                X_CU_IPv6IPAddressOrigin[2].innerText="Static";
            }
        }
    }

    showhide('div_wanList', 0);
}
function disabledAllElements()
{
    with(document.getElementById('form_internet'))
    {
        Enablewlrelay.disabled = 1;
        _L_wlrelay_Save_button.disabled = 1;
        Ssid2gName.disabled = 1;
        Ssid2gPwd.disabled = 1;
        Ssid5gName.disabled = 1;
        Ssid5gPwd.disabled = 1;
        WlanConnectStatus.disabled = 1;
        WlanConnectSsid.disabled = 1;
    }
}
function control_elementsType(elemSelectedIndex)
{
    if(elemSelectedIndex == '2')
    {
        showHide_wlrelay();
        showhide('div_X_IPMode', 0);
        showhide('div_ConnectionMode', 0);
        showhide('div_ipv4_info', 0);
        showhide('div_IPv4_AddressingType', 0);
        showhide('div_IPAddress', 0);
        showhide('div_SubnetMask', 0);
        showhide('div_GatewayIPAddress', 0);
        showhide('div_DNSServers_pri', 0);
        showhide('div_DNSServers_sec', 0);
        showhide('_L_ipv6_info', 0);
        showhide('div_X_CU_IPv6IPAddressOrigin', 0);
        showhide('div_X_CU_IPv6PrefixOrigin', 0);
        showhide('div_Username', 0);
        showhide('div_Password', 0);
        showhide('div_X_CU_IPv6IPAddress', 0);
        showhide('div_X_CU_DefaultIPv6Gateway', 0);
        showhide('div_X_CU_IPv6DNSServers_Mode', 0);
        showhide('div_X_CU_IPv6DNSServers_pri', 0);
        showhide('div_X_CU_IPv6DNSServers_sec', 0);
        $('#submitwancfg').hide();

        //无线中继初始化
        LoadSsid(1);
        showhide('NW_Basic_Button', 1);
    }

    if(elemSelectedIndex == '0' || elemSelectedIndex == '1')
    {
        showhide('submitwancfg', 1);
        showhide('NW_Basic_Button', 0);
        showHide_IPv4_AddressingType();
        showHide_wlrelay();
        showhide('div_X_IPMode', 1);
        showhide('div_wanList', 0);
    }
    if(elemSelectedIndex == '0' || elemSelectedIndex == '1')
    {
        showHide_ConnectionModeAndSrvList();
    }
    if(elemSelectedIndex == '0' || elemSelectedIndex == '1')
        showHide_ipv4_info();
    if(elemSelectedIndex == '0' || elemSelectedIndex == '1')
        showHide_pppinfo();
    if(elemSelectedIndex == '0' || elemSelectedIndex == '1')
        showHide_static_ipv4();
    if(elemSelectedIndex == '0' || elemSelectedIndex == '1')
        if(elemSelectedIndex == '0' || elemSelectedIndex == '1')
            showHide_ipv6_route();
    if(elemSelectedIndex == '0' || elemSelectedIndex == '1')
        showHide_static_ipv6();
    if(elemSelectedIndex == '0' || elemSelectedIndex == '1' )
        showHide_IPv6SitePrefix();
    if(elemSelectedIndex == '0' || elemSelectedIndex == '1')
        setDisable_NAT(elemSelectedIndex);
    if(elemSelectedIndex == '0' || elemSelectedIndex == '1' )
    {
        with(document.getElementById('form_internet'))
        {
            if(ConnectionMode.value == 'PPPoE'){
            }else if(ConnectionMode.value == 'IPoE')
            {
            }
        }
    }
    if(elemSelectedIndex == '0'){
        showhide('div_X_IPMode', 0);
    }

    showhide('div_wanList', 0);
}
function Escanresults()
{
    disabledAllElements();

    var submitForm = widget.getNewSubmitForm('Rapid.htm');
    with(document.getElementById('form_internet')) {
        submitForm.appendChild(widget.createNewElem('a', 'set'));
        submitForm.appendChild(widget.createNewElem('x',  datas.WlanRepeater[0].fullPath));
        submitForm.appendChild(widget.createNewElem('ScanWifi', "1"));
        submitForm.appendChild(widget.createNewElem('a', 'set'));
        submitForm.appendChild(widget.createNewElem('x',  "Device.WiFi.RePeater.Stats."));
        submitForm.appendChild(widget.createNewElem('WebStayReapter', "1"));
    }
    document.body.appendChild(submitForm);
    submitForm.submit();
}
function bandTypeChange(elemSelectedIndex)
{
    if(elemSelectedIndex == "0")
    {
        showhide("wifi_Relay_Ssid2gNmae",1);
        showhide("wifi_Relay_Ssid2gPwd",1);
        showhide("wifi_Relay_Ssid5gNmae",0);
        showhide("wifi_Relay_Ssid5gPwd",0);
    }
    if(elemSelectedIndex == "1")
    {
        showhide("wifi_Relay_Ssid2gNmae",0);
        showhide("wifi_Relay_Ssid2gPwd",0);
        showhide("wifi_Relay_Ssid5gNmae",1);
        showhide("wifi_Relay_Ssid5gPwd",1);
    }
    if(elemSelectedIndex == "2")
    {
        showhide("wifi_Relay_Ssid2gNmae",1);
        showhide("wifi_Relay_Ssid2gPwd",1);
        showhide("wifi_Relay_Ssid5gNmae",1);
        showhide("wifi_Relay_Ssid5gPwd",1);
    }

}
function btnApply(place)
{
    disabledAllElements();
    var submitForm = widget.getNewSubmitForm('Rapid.htm');
    with(document.getElementById('form_internet'))
    {
        var docForm = widget.getNewSubmitForm("Rapid.htm");
        docForm.appendChild(widget.createNewElem('a', 'set'));
        docForm.appendChild(widget.createNewElem('x',  datas.WlanRepeater[0].fullPath));
        if(Enablewlrelay.checked){
            docForm.appendChild(widget.createNewElem('Enable','1'));
        }
        else{
            docForm.appendChild(widget.createNewElem('Enable','0'));
        }
        if(WlanConnectBand.selectedIndex == 0){
            if(Wlan_Ssid2gpwd.value == "")
            {
                docForm.appendChild(widget.createNewElem('Akm',"open"));
            }
            else{
                docForm.appendChild(widget.createNewElem('Akm',"psk psk2"));
            }
            docForm.appendChild(widget.createNewElem('Mode', "1"));
            docForm.appendChild(widget.createNewElem('SSID', Ssid2gName.value));
            docForm.appendChild(widget.createNewElem('Password', Ssid2gPwd.value));
        }
        if(WlanConnectBand.selectedIndex == 1) {
            if(Wlan_Ssid5gpwd.value == "")
            {
                docForm.appendChild(widget.createNewElem('Akm',"open"));
            }
            else{
                docForm.appendChild(widget.createNewElem('Akm',"psk psk2"));
            }
            docForm.appendChild(widget.createNewElem('Mode', "2"));
            docForm.appendChild(widget.createNewElem('SSID5G', Ssid5gName.value));
            docForm.appendChild(widget.createNewElem('Password5G', Ssid5gPwd.value));
        }
        if(WlanConnectBand.selectedIndex == 2) {
            if(Wlan_Ssid2gpwd.value == "")
            {
                docForm.appendChild(widget.createNewElem('Akm',"open"));
            }
            else{
                docForm.appendChild(widget.createNewElem('Akm',"psk psk2"));
            }
            if(Wlan_Ssid5gpwd.value == "")
            {
                docForm.appendChild(widget.createNewElem('Akm5G',"open"));
            }
            else{
                docForm.appendChild(widget.createNewElem('Akm5G',"psk psk2"));
            }
            docForm.appendChild(widget.createNewElem('Mode', "0"));
            docForm.appendChild(widget.createNewElem('SSID', Ssid2gName.value));
            docForm.appendChild(widget.createNewElem('Password', Ssid2gPwd.value));
            docForm.appendChild(widget.createNewElem('SSID5G', Ssid5gName.value));
            docForm.appendChild(widget.createNewElem('Password5G', Ssid5gPwd.value));
        }
        document.body.appendChild(docForm);
        docForm.submit();
    }
    alert(relay_notice_msg);
}
function setWanlinkType()
{
    with(document.getElementById('form_internet'))
    {
        if(ConnectionMode.value == "IPoE"
            && ConnectionType.value == "IP_Routed"
            && AddressingType.value == "DHCP")
        {
            wanlinkType = linkTypeDhcp;
        }
        if(ConnectionMode.value == "IPoE"
            && ConnectionType.value == "IP_Routed"
            && AddressingType.value == "Static")
        {
            wanlinkType = linkTypeStatic;
        }
        if(ConnectionMode.value == "PPPoE"
            && ConnectionType.value == "IP_Routed")
        {
            wanlinkType = linkTypePPPoe;
        }
        if(ConnectionType.value == "PPPoE_Bridged")
        {
            wanlinkType = linkTypeBridge;
        }
    }
}
function getNewSubmitFormAndSetAction(isDel)
{
    var frmAction = 'Rapid.htm';
    var webAction = 'set';
    var fullpath = '';
    var i = 0;
    var j = 0;
    var wanindex=0;
    var submitForm = widget.getNewSubmitForm(frmAction);
    var wanlinkTypeNew = -1;
    var routeWanType = -1;
    var OldConnectionMode = 'IPoE';
    var wan_del_action = '';
    with(document.getElementById('form_internet'))
    {
        if(ConnectionType.value == 'IP_Routed' && ConnectionMode.value == 'IPoE')
        {
            if(AddressingType.value == "DHCP")
            {
                wanlinkTypeNew = linkTypeDhcp;
            }else if (AddressingType.value == "Static")
            {
                wanlinkTypeNew = linkTypeStatic;
            }
        }
        if(ConnectionType.value == 'IP_Routed' && ConnectionMode.value == 'PPPoE')
        {
            wanlinkTypeNew = linkTypePPPoe;
        }
        if(ConnectionType.value == 'PPPoE_Bridged')
        {
            wanlinkTypeNew = linkTypeBridge;
        }
        if(wanlinkTypeOld != wanlinkTypeNew)
        {
            webAction = 'del';
        }

        if(webAction == 'del')
        {
            //del
            if(wanlinkTypeOld == linkTypeDhcp)
            {
                ethernetLink(submitForm,webAction);
            }else if(wanlinkTypeOld == linkTypeStatic)
            {
                ethernetLink(submitForm,webAction);
            }else if(wanlinkTypeOld == linkTypePPPoe)
            {
                ethernetLink(submitForm,webAction);
                OldConnectionMode = 'PPPoE';
            }else if(wanlinkTypeOld == linkTypeBridge)
            {
                ethernetLink(submitForm,webAction);
            }
            wan_del_action = 'true';
            webAction = 'add';
        }
        if(wanlinkTypeNew == linkTypeDhcp)
        {
            //dhcp
            ethernetLink(submitForm,webAction);
            submitForm.appendChild(widget.createNewElem('ntwkPrtcl', "11"));
            ipInterface(submitForm,webAction, "IPOE");
            natInterfaceSetting(submitForm,webAction);
        }else if(wanlinkTypeNew == linkTypeStatic)
        {
            ethernetLink(submitForm,webAction);
            submitForm.appendChild(widget.createNewElem('ntwkPrtcl', "10"));
            ipInterface(submitForm,webAction, "IPOE");
            natInterfaceSetting(submitForm,webAction);
            ipInterfaceIPv4Address(submitForm,webAction);
            routerIPv4Forwarding(submitForm,webAction);
            dnsServer(submitForm,webAction, "ipv4");
        }else if(wanlinkTypeNew == linkTypePPPoe)
        {
            ethernetLink(submitForm,webAction);
            submitForm.appendChild(widget.createNewElem('ntwkPrtcl', "12"));
            pppInterface(submitForm,webAction);
            ipInterface(submitForm,webAction,"PPPOE");
            natInterfaceSetting(submitForm,webAction);
        }else if(wanlinkTypeNew == linkTypeBridge)
        {
            if(webAction == 'add')
            {
                var webAction = "add";
                ethernetLink(submitForm,webAction);
                submitForm.appendChild(widget.createNewElem('ntwkPrtcl', "13"));
                ipInterface(submitForm,webAction,"BRIDGE");
                natInterfaceSetting(submitForm,webAction);
            }

            if(webAction == 'set')
            {
                bridgePortDefault(submitForm, "set", 1);
            }
        }

        if ((wanlinkTypeNew == linkTypeDhcp) || (wanlinkTypeNew == linkTypeStatic) ||
            (wanlinkTypeNew == linkTypePPPoe))
        {
            if(X_IPMode.value == 3 || X_IPMode.value == 2)
            {
                if(X_CU_IPv6IPAddressOrigin.value != "Static")
                {
                    if(datas.dhcpv6ClientList[0].fullPath != "")
                    {
                        dhcpv6Client(submitForm,webAction,ConnectionMode.value);
                    }
                    else
                    {
                        dhcpv6Client(submitForm,'add',ConnectionMode.value);
                    }
                }
                else
                {
                    WaninterfaceIPv6(submitForm,webAction,ConnectionMode.value);
                }
            }
        }
        //enable ip interface
        if ('set' == webAction)
        {
            ipInterface_set_enable(submitForm,ConnectionMode.value, '1');
        }
        submitForm.appendChild(widget.createNewElem('a', 'set'));
        submitForm.appendChild(widget.createNewElem('x',  datas.WlanRepeater[0].fullPath));
        submitForm.appendChild(widget.createNewElem('Enable','0'));
        submitForm.appendChild(widget.createNewElem('a', 'set'));
        submitForm.appendChild(widget.createNewElem('x',  datas.WlanRepeaterStats[0].fullPath));
        submitForm.appendChild(widget.createNewElem('WebStayReapter','0'));
    }

    return submitForm;
}
function  Advancedmode(){
       window.location.href="st_routeinfo.htm";
}
function setdhcpLease(chooseValue)
{

    if (chooseValue=="minute")
        dhcpLease=60;
    if (chooseValue=="hour")
        dhcpLease=3600;
    if (chooseValue=="day")
        dhcpLease=86400;
    if (chooseValue=="week")
        dhcpLease=604800;
}
function getdhcpLease()
{

    var leaseValue=2;
    if(datas.dhcpCfg.LeaseTime==60)
        leaseValue=0;
    else if (datas.dhcpCfg.LeaseTime==3600)
        leaseValue=1;
    else if(datas.dhcpCfg.LeaseTime==604800)
        leaseValue=3;
    else
        leaseValue=2;
    return leaseValue;
}
//Step2. 根据现有值初始化页面各元素
function initPages(data)
{
    datas = data;
    console.log(datas);

    document.getElementById("ModelNameval").innerHTML= datas.deviceInfoList.ProductClass;
    var totalSecs = datas.deviceInfoList.UpTime;
    var days = parseInt(totalSecs/86400);
    var hours = parseInt((totalSecs%86400)/3600);
    var minutes = parseInt((totalSecs%3600)/60);
    var secs = parseInt(totalSecs%60);
    var uptimestr="";
    if(days > 0)
    {
        uptimestr = uptimestr + days+"天";
    }
    if(days > 0 || hours > 0)
    {
        uptimestr = uptimestr + hours + "小时";
    }
    if(days > 0 || hours > 0 || minutes > 0)
    {
        uptimestr = uptimestr + minutes + "分";
    }
    uptimestr = uptimestr + secs + "秒";
    uptimestr = uptimestr +"(共计"+totalSecs+"秒)";

    document.getElementById("Uptimeval").innerHTML= uptimestr;
//wan 初始化开始
//无线中继初始化
    LoadSsid(1);
//ipv4

    var isEnableBridge = 0;
    var isDhcpv4 = 0;
    var isIpv4Static = 0;
    var isIpv6Static = 0;
    var isPPPOE = 0;
    var isEnableWlrelay = 0;

    isEnableWlrelay = isExistsEnableWlrelay();
    isEnableBridge = isExistsEnableBridge();
    isDhcpv4 = isExistsDhcpv4();
    isIpv4Static = isExistsIpv4Static();
    isPPPOE = isExistsPPPOE();

    if(isEnableWlrelay)
    {
        showhide('WlanEnable', 1);
        showhide('wifi_Relay_Status', 1);
        showhide('wifi_Relay_Ssid', 1);
        showhide('wifi_Relay_band', 1);
        showhide('NW_Basic_Button', 1);
        showhide('wifi_Relay_Ssids', 1);
        if(document.getElementById("WlanConnectBand").selectedIndex == "0")
        {
            showhide("wifi_Relay_Ssid2gNmae",1);
            showhide("wifi_Relay_Ssid2gPwd",1);
            $("#Wlan_Ssid2gname")[0].value=datas.WlanRepeater[0].SSID;
        }
        if(document.getElementById("WlanConnectBand").selectedIndex == "1")
        {
            showhide("wifi_Relay_Ssid5gNmae",1);
            showhide("wifi_Relay_Ssid5gPwd",1);
            $("#Wlan_Ssid5gname")[0].value=datas.WlanRepeater[0].SSID5G;
        }
        if(document.getElementById("WlanConnectBand").selectedIndex == "2")
        {
            showhide("wifi_Relay_Ssid2gNmae",1);
            showhide("wifi_Relay_Ssid2gPwd",1);
            showhide("wifi_Relay_Ssid5gNmae",1);
            showhide("wifi_Relay_Ssid5gPwd",1);
            $("#Wlan_Ssid2gname")[0].value=datas.WlanRepeater[0].SSID;
            $("#Wlan_Ssid5gname")[0].value=datas.WlanRepeater[0].SSID5G;
        }
    }
    else{
        showhide('WlanEnable', 0);
        showhide('wifi_Relay_Status', 0);
        showhide('wifi_Relay_Ssid', 0);
        showhide('wifi_Relay_band', 0);
        showhide('NW_Basic_Button', 0);
        showhide('wifi_Relay_Ssids', 0);
        showhide('wifi_Relay_Ssid2gPwd', 0);
        showhide('wifi_Relay_Ssid5gPwd', 0);
    }
    if(isEnableBridge)
    {
        wanlinkType = linkTypeBridge;
    }else if(isDhcpv4)
    {
        wanlinkType = linkTypeDhcp;
    }else if(isIpv4Static)
    {
        wanlinkType = linkTypeStatic;
    }else if(isPPPOE)
    {
        wanlinkType = linkTypePPPoe;
    }
    wanlinkTypeOld = wanlinkType;
    wanConnChanged();
    if($('#WanConnectMode_select')[0].selectedIndex == "1" && $('#WanIP_Mode_select')[0].selectedIndex == "0")
    {
        $("#div_X_CU_IPv6PrefixOrigin")[0].style.display = 'none';
    }

    with(document.getElementById('form_internet'))
    {
        ConnectionTypeOld= ConnectionType.value;
        X_IPModeOld = X_IPMode.value;
        X_CU_IPv6IPAddressOriginOld = X_CU_IPv6IPAddressOrigin.value;
        if(ConnectionType.selectedIndex == 0)
        {
            showhide('div_X_IPMode', 0);
        }
        if(ConnectionType.selectedIndex != 2)
        {
            showhide('wifiRelayTable', 0);
            showhide('wifiRelay5gTable', 0);
            showhide('wifi_Relay_Ssids5g', 0);
        }
        else{
            showhide('wifiRelayTable', 1);
            showhide('wifiRelay5gTable', 1);
            showhide('wifi_Relay_Ssids5g', 1);
        }
        if(datas.region == "SiChuan" && datas.wanInfo[0].fullPath=="")
        {
            ConnectionType.selectedIndex =1;
            X_IPMode.value =3;
            showhide('div_ConnectionMode', 1);
            showhide('div_ipv4_info', 1);
            showhide('div_IPv4_AddressingType', 1);
            showhide('div_ipv6_info', 1);
            showhide('_L_ipv6_info', 1);
            showhide('div_X_CU_IPv6IPAddressOrigin', 1);
            showhide('div_X_CU_IPv6PrefixOrigin', 1);
            X_CU_IPv6IPAddressOrigin.value ="DHCPv6";
        }
    }
    document.getElementById("form_internet").style="visibility: visible";
    document.getElementsByClassName("table3_tr2_td1 ")[0].style.cssText="visibility: visible";
    //wan 初始化结束
    //wifi初始话开始
    if($("#channel2g")[0].length >1){
        ;
    }
    else{
        genChannelOptions();
    }
    //enable
    setCheckBoxValue("enable2g",data.WlanChan[index2g].Enable);
    setCheckBoxValue("enable5g",data.WlanChan[index5g].Enable);
    $("#ssid1").val(data.WlanBaseCfg[index2g*4].SSID);
    $("#ssid5").val(data.WlanBaseCfg[index5g*4].SSID);
    $("#password2g").val(data.WlanAuth[index2g*4].KeyPassphrase);
    $("#password5g").val(data.WlanAuth[index5g*4].KeyPassphrase);
    //channel
    if ( data.WlanChan[index2g].AutoChannelEnable == "1" )
    {
        $("#channel2g").val("0");
    }
    else
    {
        $("#channel2g").val(data.WlanChan[index2g].Channel);
    }
    //channel
    if ( data.WlanChan[index5g].AutoChannelEnable == "1" )
    {
        $("#channel5g").val("0");
    }
    else
    {
        $("#channel5g").val(data.WlanChan[index5g].Channel);
    }
    //wifi 初始化结束

    //IPv4
    $("#lanIpAddress").val( data.ipcfg[0].IPAddress );
    $("#lanMask").val( data.ipcfg[0].SubnetMask );
    setCheckBoxValue("enableDHCP", data.dhcpCfg.Enable );
    //
    $("#dhcpstart").val( data.dhcpCfg.MinAddress );
    $("#dhcpend").val( data.dhcpCfg.MaxAddress );
    $("#dhcpMask").val(  data.dhcpCfg.SubnetMask  ) ;
    $("#dhcpDnsServer").val(  data.dhcpCfg.DNSServers  ) ;
    // $("#dhcpLeaseTime").val(  data.dhcpCfg.LeaseTime  ) ;
    document.getElementsByName("dhcpLeaseTime")[0].selectedIndex = getdhcpLease();

    if(datas.ipv4AddressList.length >1)
    {
        $("#linktype").html(datas.ipv4AddressList[1].AddressingType);
        $("#ipaddr").html(datas.ipv4AddressList[1].IPAddress);
        $("#gwaddr").html(datas.routerIPv4ForwardingList[0].GatewayIPAddress);
        $("#dns").html(datas.dnsClientList[0].X_BROADCOM_COM_ActiveDnsServers);
    }
    // listDevices();
    // listEth();
    //mesh 开始
    setCheckBoxValue("meshenable",datas.Meshcfg.Enable);
    if (datas.Meshcfg.status == 1)
    {
        $("#meshstatusl").html("组网成功");
    }
    else{
        $("#meshstatusl").html("未组网");
    }
    if (datas.Meshcfg.Enable == 1)
    {
        // if (datas.Meshcfg.type == 0)
        // {
        //     $("#_L_mesh_type_label")[0].value = 0;
        // }
        // else{
        //     $("#_L_mesh_type_label")[0].value = 1;
        // }
        if(datas.Meshcfg.mode == "3")
        {
            _L_mesh_role_label1.selectedIndex = 0;
        }
        if(datas.Meshcfg.mode == "2")
        {
            _L_mesh_role_label1.selectedIndex = 1;
        //     showhide("wifissidname",0);
        //     showhide("wifissidpassword",0);
        //     showhide("wifibackssidname",0);
        //     showhide("wifibackssidpassword",0);
        }
        // ssidname.value=datas.Meshcfg.fh_ssid;
        // ssidpassword.value=datas.Meshcfg.fh_wpa_psk;
        // ssidbackname.value=datas.Meshcfg.bh_ssid;
        // ssidbackpassword.value=datas.Meshcfg.bh_wpa_psk;
    }
    else
    {
        // $("#WlanMeshStatus").hide();
        // showhide("meshtype",0);
        // showhide("wifissidrole",0);
        // showhide("wifissidname",0);
        // showhide("wifissidpassword",0);
        // showhide("wifibackssidname",0);
        // showhide("wifibackssidpassword",0);
    }
    initSelect();
    //mesh 结束
}

//Step3.校验参数合法性
function checkForm(formid,button_id)
{

    if ( "submitwancfg" == button_id )
    {
        var wanIpAddress;
        var wanSubnetMask;
        var wanIntfGateway;
        var dnsPrimary;
        var dnsSecondary;
        var pppUserName;
        var pppPassword;

        with(document.getElementById('form_internet')) {
            if(datas.wanInfo[0].ntwkPrtcl != "13"){
                wanIpAddress = IPAddress.value;
                wanSubnetMask = SubnetMask.value;
                wanIntfGateway = GatewayIPAddress.value;
                dnsPrimary = DNSServers_pri.value;
                dnsSecondary = DNSServers_sec.value;

                pppUserName = Username.value;
                pppPassword = Password.value;

                if(ConnectionMode.selectedIndex == "1"){
                    if (pppUserName.length == 0) {
                        alert("用户名不能为空!");
                        return 0;
                    } else if (pppUserName.length > 64) {
                        alert("用户名长度不能大于64!");
                        return 0;
                    }

                    if (isValidPppName(pppUserName) == false || isInvalidStr(pppUserName)) {
                        alert("用户名包含非法字符或者非法字符串!");
                        return 0;
                    }

                    if (pppPassword.length == 0) {
                        alert("密码不能为空!");
                        return 0;
                    } else if (pppPassword.length > 32) {
                        alert("密码长度不能大于32!");
                        return 0;
                    }

                    if (isValidPppName(pppPassword) == false || isInvalidStr(pppPassword)) {
                        alert("密码包含非法字符或者非法字符串!");
                        return 0;
                    }
                }

                if(AddressingType.selectedIndex == "1" && ConnectionMode.selectedIndex == "0")
                {
                    if (valid.isValidIpAddress(wanIpAddress) == false) {
                        alert("IP地址 " + wanIpAddress + " 无效!");
                        return 0;
                    }

                    if (valid.isValidSubnetMask(wanSubnetMask) == false) {
                        alert("子网掩码 " + wanSubnetMask + " 无效!");
                        return 0;
                    }

                    if (valid.isValidIpAddress(wanIntfGateway) == false) {
                        alert("缺省网关 " + wanIntfGateway + " 无效!");
                        return 0;
                    }

                    if (valid.isValidIpAddress(dnsPrimary) == false) {
                        alert("首选DNS " + dnsPrimary + " 无效!");
                        return 0;
                    }

                    if (dnsSecondary != "" && dnsSecondary != "0.0.0.0" && valid.isValidIpAddress(dnsSecondary) == false) {
                        alert("备选DNS " + dnsSecondary + " 无效!");
                        return 0;
                    }
                }
            }

            return 1;
        }
    }

    if ( $('#enable2g').is(":checked") )
    {
        if ( $("#ssid1").val().length == 0  )
        {
            alert("请输入2.4g无线名称");
            return 0;
        }
        else if ( $("#ssid1").val().length > 32   )
        {
            alert("2.4g无线名称最长只支持32个字符");
            return 0;
        }
    }

    if ( $('#enable5g').is(":checked") )
    {
        if ( $("#ssid5").val().length == 0  )
        {
            alert("请输入5g无线名称");
            return 0;
        }
        else if ( $("#ssid5").val().length > 32   )
        {
            alert("5g无线名称最长只支持32个字符");
            return 0;
        }
    }
    if($('#password2g')[0].value == ""){
        alert("请输入2.4g无线密码");
        return 0;
    }
    if($('#password5g')[0].value == ""){
        alert("请输入5g无线密码");
        return 0;
    }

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

        // if(isNaN($("#dhcpLeaseTime").val()) == true){
        //     alert('LeaseTime ' + $("#dhcpLeaseTime").val() + ' is invalid.');
        //     return false;
        // }
        //
        // else if(parseInt($("#dhcpLeaseTime").val()) < -1 || parseInt($("#dhcpLeaseTime").val()) > 2147483647){
        //     alert('LeaseTime ' + $("#dhcpLeaseTime").val() + ' is not in range[-1 ~ 2147483647].');
        //     return false;
        // }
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
    }
    // if(_L_mesh_role_label1.value != 2 && meshenable.checked)
    // {
        // if (ssidname.value.length == 0 || ssidbackname.value.length == 0) {
        //     alert('请输入SSID名称!');
        //     return 0;
        // }
        // if (isInvalidStr(ssidname.value) || isInvalidStr(ssidbackname.value)) {
        //     alert("SSID名称包含非法字符或者非法字符串!");
        //     return 0;
        // }
        // if (ssidpassword.value.length == 0 || ssidbackpassword.value.length == 0) {
        //     alert('请输入SSID密码！');
        //     return 0;
        // }
        // if (isInvalidStr(ssidpassword.value) || isInvalidStr(ssidbackpassword.value)) {
        //     alert("SSID密码包含非法字符或者非法字符串!");
        //     return 0;
        // }
    // }
    return true;
}

//Step4.拼Form
function createForm( formid ,button_id)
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
        if(dhcpLeaseTime.value == "minute")
        {
            dhcpLease == 60;
        }
        if(dhcpLeaseTime.value == "hour")
        {
            dhcpLease == 3600;
        }
        if(dhcpLeaseTime.value == "day")
        {
            dhcpLease == 86400;
        }
        if(dhcpLeaseTime.value == "week")
        {
            dhcpLease == 604800;
        }
        docForm.appendChild(widget.createNewElem('LeaseTime', dhcpLease   ));


        docForm.appendChild(widget.createNewElem('a', 'set'));
        docForm.appendChild(widget.createNewElem('x', datas.ipcfg[0].fullPath));
        docForm.appendChild(widget.createNewElem('IPAddress', $("#lanIpAddress").val()   ));
        docForm.appendChild(widget.createNewElem('SubnetMask', $("#lanMask").val()   ));
    }
    if ( "submitwancfg" == button_id )
    {
        var i = 0;
        var tempStr = '';
        with(document.getElementById('form_internet'))
        {
            if(((X_IPMode.value == '2')||(X_IPMode.value == '3'))&&(ConnectionType.value == 'IP_Routed')&&
                (ConnectionMode.value == 'PPPoE') && ("Static" == X_CU_IPv6IPAddressOrigin.value))
            {
                alert("PPPOE do not support Static IPV6");
                return;
            }

            if((X_IPMode.value == '3')&&(ConnectionType.value == 'IP_Routed') && (ConnectionMode.value == 'IPoE') &&
                ("DHCP" == AddressingType.value) && ("Static" == X_CU_IPv6IPAddressOrigin.value))
            {
                alert("DHCP do not support Static IPV6");
                return;
            }

            setWanlinkType();
            var submitForm = getNewSubmitFormAndSetAction(false);
            $('#submitwancfg')[0].disabled = true;
            document.body.appendChild(submitForm);
            submitForm.submit();

        }
    }
    if ( d_notice1.style.display == "block") {
        //2G
        if ($('#enable2g').is(":checked")) //enable WIFI
        {
            //2G
            docForm.appendChild(widget.createNewElem('a', 'set'));
            docForm.appendChild(widget.createNewElem('x', datas.WlanChan[index2g].fullPath));
            //Channel
            if ($("#channel2g").val() == "0") {
                docForm.appendChild(widget.createNewElem('AutoChannelEnable', "1"));
            }
            else {
                docForm.appendChild(widget.createNewElem('AutoChannelEnable', "0"));
                docForm.appendChild(widget.createNewElem('Channel', $("#channel2g").val()));
            }
            //Enable
            docForm.appendChild(widget.createNewElem('Enable', "1"));

            //Enable
            docForm.appendChild(widget.createNewElem('a', 'set'));
            docForm.appendChild(widget.createNewElem('x', datas.WlanBaseCfg[0].fullPath));
            //SSID
            docForm.appendChild(widget.createNewElem('SSID', $("#ssid1").val()));

            //Encription & Password
            docForm.appendChild(widget.createNewElem('a', 'set'));
            docForm.appendChild(widget.createNewElem('x', datas.WlanAuth[0].fullPath));
            docForm.appendChild(widget.createNewElem('KeyPassphrase', $("#password2g").val()));
        }
        else {
            //Enable
            docForm.appendChild(widget.createNewElem('a', 'set'));
            docForm.appendChild(widget.createNewElem('x', datas.WlanChan[index2g].fullPath));
            docForm.appendChild(widget.createNewElem('Enable', "0"));
        }

        //5G
        if ($('#enable5g').is(":checked")) //enable WIFI
        {
            docForm.appendChild(widget.createNewElem('a', 'set'));
            docForm.appendChild(widget.createNewElem('x', datas.WlanChan[index5g].fullPath));
            //Channel
            if ($("#channel5g").val() == "0") {
                docForm.appendChild(widget.createNewElem('AutoChannelEnable', "1"));
            }
            else {
                docForm.appendChild(widget.createNewElem('AutoChannelEnable', "0"));
                docForm.appendChild(widget.createNewElem('Channel', $("#channel5g").val()));
            }
            //Enable
            docForm.appendChild(widget.createNewElem('Enable', "1"));
            //Enable
            docForm.appendChild(widget.createNewElem('a', 'set'));
            docForm.appendChild(widget.createNewElem('x', datas.WlanBaseCfg[4].fullPath));
            //SSID
            docForm.appendChild(widget.createNewElem('SSID', $("#ssid5").val()));

            //Encription & Password
            docForm.appendChild(widget.createNewElem('a', 'set'));
            docForm.appendChild(widget.createNewElem('x', datas.WlanAuth[4].fullPath));
            docForm.appendChild(widget.createNewElem('KeyPassphrase', $("#password5g").val()));
        }
        else {
            //Enable
            docForm.appendChild(widget.createNewElem('a', 'set'));
            docForm.appendChild(widget.createNewElem('x', datas.WlanChan[index5g].fullPath));
            docForm.appendChild(widget.createNewElem('Enable', "0"));
        }
    }
    if ("saveMeshCfg" == button_id )
    {
        if (  $('#meshenable').is(":checked") )
        {
            docForm.appendChild(widget.createNewElem('a', 'set'));
            docForm.appendChild(widget.createNewElem('x', datas.Meshcfg.fullPath));
            docForm.appendChild(widget.createNewElem('Enable', '1'));
            docForm.appendChild(widget.createNewElem('status', '1'));
            $('#saveMeshCfg')[0].disabled = 1;
            // docForm.appendChild(widget.createNewElem('type', _L_mesh_type_label.value));
            docForm.appendChild(widget.createNewElem('mode', _L_mesh_role_label1.value));
            // docForm.appendChild(widget.createNewElem('fh_ssid', ssidname.value));
            // docForm.appendChild(widget.createNewElem('fh_wpa_psk', ssidpassword.value));
            // docForm.appendChild(widget.createNewElem('bh_ssid', ssidbackname.value));
            // docForm.appendChild(widget.createNewElem('bh_wpa_psk', ssidbackpassword.value));
        }
        else
        {
            $('#saveMeshCfg')[0].disabled = 0;
            docForm.appendChild(widget.createNewElem('a', 'set'));
            docForm.appendChild(widget.createNewElem('x', datas.Meshcfg.fullPath));
            docForm.appendChild(widget.createNewElem('Enable', '0'));
            docForm.appendChild(widget.createNewElem('status', '0'));
        }
    }
    docForm.appendChild(widget.createNewElem('a', 'set'));
    docForm.appendChild(widget.createNewElem('x', datas.ConfigStatus.fullPath));
    docForm.appendChild(widget.createNewElem('Status', '1'));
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
        document.getElementsByClassName("content")[0].style.width='710px';
    }
    if(isiOS)
	{
		var win_width = $(window).width();
		if(win_width < 600){
            if($("body").width()){
				$("body").width(700)
			}else{
				$("html").width(700)
			}
		}
	}
    if(!isAndroid && !isiOS){
        document.getElementsByClassName("content")[0].style.width = "60%"; //用于解决pc端一键配置页面的排版问题
    }

});
function wanTypechange()
{

    var type = $("#type").val();
    if (type == "dhcp")
    {
        $("#selectdns").show();
        $("#pppoe").hide();
        $("#static").hide();
        $("#dns").hide();
        $("#iptv").hide();
    }
    else if (type == "pppoe")
    {
        $("#selectdns").show();
        $("#pppoe").show();
        $("#static").hide();
        $("#dns").hide();
        $("#iptv").hide();
    }
    else if (type == "static")
    {
        $("#selectdns").hide();
        $("#pppoe").hide();
        $("#static").show();
        $("#dns").show();
        $("#iptv").hide();

    }
    else if (type == "bridge")
    {
        $("#selectdns").hide();
        $("#pppoe").hide();
        $("#static").hide();
        $("#dns").hide();
        $("#iptv").show();
    }
}

function showIPv6Static()
{
    if ( $("#IPv6IPAddressOrigin").val() == "Static" )
    {
        $("._ipv6static").show();
    }
    else
    {
        $("._ipv6static").hide();
    }
}

function showPrefixMode()
{
    if ( $('#enablePrefix').is(":checked") )
    {
        $("._ipv6prefixmode").show();
        showPrefix();
    }
    else
    {
        $("._ipv6prefixmode").hide();
        $("._ipv6prefix").hide();
    }
}

function showPrefix()
{
    if ( $('#IPv6PrefixOrigin').val() == "Static" )
    {
        $("._ipv6prefix").show();
    }
    else
    {
        $("._ipv6prefix").hide();
    }
}



function showDSLite()
{
    if ( $('#enabledslite').is(":checked") )
    {
        $("._aftrcfg").show();
        showAftr();
    }
    else
    {
        $("._aftrcfg").hide();
        $("._aftraddr").hide();
    }

}


function showAftr()
{
    if ( $('#AftrMode').val() == "1" )
    {
        $("._aftraddr").show();
    }
    else
    {
        $("._aftraddr").hide();
    }
}

function initIPv6()
{
    showIPv6Static();
    showPrefixMode();
    showPrefix();
    showDSLite();
    showAftr();
}

function changeAuthMode(mode_id,show_id)
{
    if ($('#'+mode_id).val() != "none" )
    {
        $('#'+show_id).show();
    }
    else
    {
        $('#'+show_id).hide();
    }
}
function initStyle()
{
    initSelect();
    initIPv6();
    $("#autodns").on('click',function(){
        $("#dns").hide();
    });

    $("#manualdns").on('click',function(){
        $("#dns").show();
    });

    $("#type").on("change",function(){
        wanTypechange();
    });

    $("#submitwancfg").on('click',function(){
        submitForm('',"submitwancfg");
        $("#go").click();
        if(wanlinkTypeNew = "bridge" && wanlinkTypeOld != "bridge")
        {
            $("#configuringa")[0].innerText="设置中，如需进行其他设置，需重新登陆！";
        }
        else{
            $("#configuringa")[0].innerText="设置中";
        }
    });

    $("#cancelwancfg").on('click',function(){
        initPages(datas);
    });

    $('#showpassword').on('click', function () {
        showpasswordfun();
    });

    $('#showpassword5g').on('click', function () {
        showpassword5gfun();
    });
    $("#saveLan4").on('click',function(){
        submitForm('','saveLan4');
    });
    $("#factory_reset").on('click',function(){
        $("#a_restore_info").click();
    });
    $("#do_restore_cfg").on('click',function(){
        $("#a_update_cfg_notice").click();
        $.ajax({
            url			: "devicemng_restoreinfo.htm",
            type		: "post",
            async		: true,
            error		: function(){
                console.log("服务加载错误，错误代码：" + arguments[1]);
            },
            success		: function(data){
                setTimeout(function(){
                    var loc = 'indexnew.htm';
                    var code = 'window.top.location="' + loc + '"';
                    eval(code);
                },40000);
            }
        });
        return;
    });
    $("#b_reboot").on('click',function(){
        $(".dialog1").hide();
        $("#a_rebootCf").click();
    });
    $("#doReboot").on('click',function(){
        $.ajax({
            url			: "devicemng_rebootinfo.htm",
            type		: "post",
            async		: true,
            data		: params,
            error		: function(){
                console.log("服务加载错误，错误代码：" + arguments[1]);
            },
            success		: function(data){
                setTimeout(function(){
                    var loc = 'indexnew.htm';
                    var code = 'window.top.location="' + loc + '"';
                    eval(code);
                },40000);
            }
        });
        return;
    });

    $("#saveValues").on('click',function(){
        $("#notice_disconnect").click();
    });
    $("#cancel").on('click',function(){
        $("#lean_overlay").click();
    });
    $("#commit").on('click',function(){
        progressing_bar(10000, 1000);
        submitForm('','');
    });
    $("#saveMeshCfg").on('click',function(){
        submitForm('',"saveMeshCfg");
        $("#lean_overlay").click();
    });

}
//wan 连接结束

//wifi 设置开始
function genChannelOptions()
{
    gen2gChannel("#channel2g");
    gen5gChannel("#channel5g");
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
function showpasswordfun(){
    var pic=$('#showpassword').attr('src').split('/');
    if ( pic[ pic.length - 1 ] == "eye.png" )
    {
        $('#password2gshow').html('' +
            '<input type="password" id="password2g" class="input_text1">' +
            '<img src="../uimage/close-eye.png" id="showpassword" for="#password5sg">' +
            '');
        $("#password2g").val(datas.WlanAuth[0].KeyPassphrase);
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
        $("#password2g").val(datas.WlanAuth[0].KeyPassphrase);
        $('#showpassword').on('click', function () {
            showpasswordfun();
        });
    }
}
function showpassword5gfun(){
    var pic5g=$('#showpassword5g').attr('src').split('/');
    if ( pic5g[ pic5g.length - 1 ] == "eye.png" )
    {
        $('#password5gshow').html('' +
            '<input type="password" id="password5g" class="input_text1">' +
            '<img src="../uimage/close-eye.png" id="showpassword5g" for="#password5sg">' +
            '');
        $("#password5g").val(datas.WlanAuth[4].KeyPassphrase);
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
        $("#password5g").val(datas.WlanAuth[4].KeyPassphrase);
        $('#showpassword5g').on('click', function () {
            showpassword5gfun();
        });
    }
}
//wifi设置结束
// function listEth(){
//     $("#devices_eth1").empty();
//     var $newdevice ;
//
//     data = datas.EthernetInterface;
//     for ( var i = 0 ; i < data.length ; i++ ) {
//         if(data[i].DuplexMode == "Full")
//         {
//             var mode = "全双工";
//         }
//         else{
//             var mode = "半双工";
//         }
//         if(data[i].Status == "Up")
//         {
//             var devicea = "已连接设备";
//         }
//         else{
//             var devicea = "未连接设备";
//         }
//         var newWalh = '<tr>' +
//             '		<td class="table_title3_td wp20 center">' + "网口"+i + '</td>' +
//             '		<td class="table_title3_td wp20 center">' + mode + '</td>' +
//             '		<td class="table_title3_td wp20 center">' + data[i].MaxBitRate +"M" + '</td>' +
//             '		<td class="table_title3_td wp20 center">' + devicea + '</td>' +
//             '	</tr>';
//         $newdevice = $(newWalh);
//         $newdevice.appendTo($("#devices_eth1"));
//     }
// }
// function listDevices()
// {
//     $("#devices_eth").empty();
//     var $newdevice ;
//     var devRawArraylist1 = datas.devListStrlist1[0].split("|");
//     var devRawArraylist = datas.devListStrlist[0].split("|");
//
//     data = datas.HostsList;
//     for ( var i = 0 ; i < data.length ; i++ ) {
//         if (data[i].Active == 1) {
//             if (datas.WlanRepeater[0].Enable == 1 && ((datas.WlanRepeater[0].SelectRadio == "1" && data[i].Layer1Interface.indexOf("SSID.1") > -1) || (datas.WlanRepeater[0].SelectRadio == "2" && data[i].Layer1Interface.indexOf("SSID.5") > -1))) {
//                 continue;
//             }
//             for (var j = 0; j < datas.HostsList.length; j++) {
//                 if (datas.HostsList[j].Layer1Interface.indexOf("1") > -1) {
//                     var coneth = "网口0";
//                 }
//                 if (datas.HostsList[j].Layer1Interface.indexOf("2") > -1) {
//                     var coneth = "网口1";
//                 }
//                 if (datas.HostsList[j].Layer1Interface.indexOf("3") > -1) {
//                     var coneth = "网口2";
//                 }
//                 if (datas.HostsList[j].Layer1Interface.indexOf("4") > -1) {
//                     var coneth = "网口3";
//                 }
//                 if (datas.HostsList[j].Layer1Interface.indexOf("5") > -1) {
//                     var coneth = "网口4";
//                 }
//                 if (datas.HostsList[j].Layer1Interface.indexOf("SSID") > -1) {
//                     var show5gor2g = datas.HostsList[j].Layer1Interface;
//                     show5gor2g = show5gor2g.split(".");
//                     if (parseInt(show5gor2g[3]) >= 5) {
//                         var coneth = "5G";
//                     }
//                     else {
//                         var coneth = "2.4G";
//                     }
//                 }
//             }
//             var newWalh = '<tr>' +
//                 '		<td class="table_title3_td wp20 center">' + data[i].PhysAddress + '</td>' +
//                 '		<td class="table_title3_td wp20 center">' + data[i].IPAddress + '</td>' +
//                 '		<td class="table_title3_td wp20 center">' + coneth + '</td>' +
//                 '	</tr>';
//             $newdevice = $(newWalh);
//             $newdevice.appendTo($("#devices_eth"));
//         }
//     }
// }
//mesh 开始
function change_meshrole(val) {
    if(val == "2")
    {
        showhide("wifissidname",0);
        showhide("wifissidpassword",0);
        showhide("wifibackssidname",0);
        showhide("wifibackssidpassword",0);
    }
    if(val == "3")
    {
        showhide("wifissidname",1);
        showhide("wifissidpassword",1);
        showhide("wifibackssidname",1);
        showhide("wifibackssidpassword",1);
    }
}
function change_meshenable(val) {
    if(val.checked)
    {
        showhide("meshtype",1);
        showhide("wifissidrole",1);
        // showhide("wifissidname",1);
        // showhide("wifissidpassword",1);
        // showhide("wifibackssidname",1);
        // showhide("wifibackssidpassword",1);
        // ssidname.value=datas.Meshcfg.fh_ssid;
        // ssidpassword.value=datas.Meshcfg.fh_wpa_psk;
        // ssidbackname.value=datas.Meshcfg.bh_ssid;
        // ssidbackpassword.value=datas.Meshcfg.bh_wpa_psk;
    }
    else{
        showhide("meshtype",0);
        showhide("wifissidrole",0);
        // showhide("wifissidname",0);
        // showhide("wifissidpassword",0);
        // showhide("wifibackssidname",0);
        // showhide("wifibackssidpassword",0);
    }
}
//mesh 结束