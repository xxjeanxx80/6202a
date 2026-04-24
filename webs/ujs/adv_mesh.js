/*
Step1. 在uajax文件夹中对应的HTML文件中 拼接JSON数据，用于获取设备中的实时值
拼接注意使用JSON的格,使用 {} 包括所有的内容，请参考 nm_wifi_json.html
*/

//Step2. 根据现有值初始化页面各元素
function initPages(data)
{
	datas = data;
	
    setCheckBoxValue("meshenable",datas.Meshcfg.Enable);
	meshenable.disabled=true;
 //   if (datas.Meshcfg.Enable == 1)
 //   {
 //       $("#meshstatusll").html("开启");
 //   }
 //   else{
 //       $("#meshstatusll").html("关闭");
 //   }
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
            // showhide("wifissidname",0);
            // showhide("wifissidpassword",0);
            // showhide("wifibackssidname",0);
            // showhide("wifibackssidpassword",0);
        }
        // ssidname.value=datas.Meshcfg.fh_ssid;
        // ssidpassword.value=datas.Meshcfg.fh_wpa_psk;
        // ssidbackname.value=datas.Meshcfg.bh_ssid;
        // ssidbackpassword.value=datas.Meshcfg.bh_wpa_psk;

        if (data.Meshcfg.neighbor=="")
        {

        }
        else
        {
            wifi_mesh_agent_list.style.display="";
            $("#devices_eth").empty();

            var strtable = '';
            for(var i=0; i<data.Meshcfg.neighbor.split(";").length-1; i++)
            {
                data.Meshcfg.neighbor.split(";")[i].split("|")[2]=(data.Meshcfg.neighbor.split(";")[i].split("|")[2]==0)?"":data.Meshcfg.neighbor.split(";")[i].split("|")[2];

                strtable += "<tr>";
                strtable += "<td id=agent_" + i + "_num class='table_title1_td'>" + data.Meshcfg.neighbor.split(";")[i].split("|")[1] + "</td>";
                strtable += "<td id=agent_" + i + "_name class='table_title1_td'>" + data.Meshcfg.neighbor.split(";")[i].split("|")[2]+ "</td>";
                if(data.Meshcfg.neighbor.split(";")[i].split("|")[0].indexOf("wl1") > -1)
                {
                    strtable += "<td id=agent_" + i + "_mac class='table_title1_td'>无线5G</td>";
                }
                if(data.Meshcfg.neighbor.split(";")[i].split("|")[0].indexOf("wl0") > -1)
                {
                    strtable += "<td id=agent_" + i + "_mac class='table_title1_td'>无线2.4G</td>";
                }
                if(data.Meshcfg.neighbor.split(";")[i].split("|")[0].indexOf("eth0") > -1)
                {
                    strtable += "<td id=agent_" + i + "_mac class='table_title1_td'>WAN口</td>";
                }
                if(data.Meshcfg.neighbor.split(";")[i].split("|")[0].indexOf("eth1") > -1)
                {
                    strtable += "<td id=agent_" + i + "_mac class='table_title1_td'>网口1</td>";
                }
                if(data.Meshcfg.neighbor.split(";")[i].split("|")[0].indexOf("eth2") > -1)
                {
                    strtable += "<td id=agent_" + i + "_mac class='table_title1_td'>网口2</td>";
                }
                if(data.Meshcfg.neighbor.split(";")[i].split("|")[0].indexOf("eth3") > -1)
                {
                    strtable += "<td id=agent_" + i + "_mac class='table_title1_td'>网口3</td>";
                }
                if(data.Meshcfg.neighbor.split(";")[i].split("|")[0].indexOf("eth4") > -1)
                {
                    strtable += "<td id=agent_" + i + "_mac class='table_title1_td'>网口4</td>";
                }
				if(data.Meshcfg.neighbor.split(";")[i].split("|")[0].indexOf("wds") > -1)
                {
                    strtable += "<td id=agent_" + i + "_mac class='table_title1_td'>无线</td>";
                }
                // strtable += "<td id=agent_" + i + "_mac class='table_title1_td'>" + data.Meshcfg.neighbor.split(";")[i].split("|")[0] + "</td>";
                strtable += "</tr>";

            }
            $( strtable).appendTo($("#devices_eth"));
        }
        if(data.MultiapNode.fullPath == "")
        {
            document.getElementsByClassName("mesh_topology")[0].outerHTML ="";
        }
        else {
            var TopologyControlstr = "";
            var TopologyControl = '' +
                '<div class="control_logo">' +
                '<p>主AP</p>' +
                '<img src="uimage/control.png" alt=""/>' +
                '</div>' +
                '<ul class="control_info">' +
                // '<li><span>LAN</span><img src="lan.png" alt=""/></li>' +
                '<li><span>Mac</span><span>' + datas.Meshcfg.ctrlagent + '</span></li>' +
                // '<li><span>信号</span><span>-34</span></li>'+
                '</ul>';

            TopologyControlstr = TopologyControlstr + TopologyControl;
            document.getElementById('TopologyControl').innerHTML = TopologyControlstr;

     //第二级 所有树状并联设备
            var TopologyAgentstr = '';
            var TopologyAgenti = '';
            var num1 = 0;
	    var ttt = [];
                for (var i = 0; i < datas.MultiapNode.length; i++) {
                    if (datas.MultiapNode[i].al == datas.Meshcfg.ctrlagent) {
                        for (var j = 0; j < datas.MultiapNode[i].nbal.split(";").length - 1; j++) {
                            // if(datas.MultiapNode[i].nbal.split(";")[j].indexOf(validatenum)>-1){
                                TopologyAgenti =TopologyAgenti +
                                    '<div class="mesh_topology_agent_box">' +
                                    '<div class="agent_line"></div>' +
                                    '<div class="mesh_topology_agent">' +
                                    '<div class="control_logo">' +
                                    '<p>从AP</p>' +
                                    '<img src="uimage/agent.png" alt=""/>' +
                                    '</div>' +
                                    '<ul class="control_info">' +
                                    // '<li><span>LAN</span><img src="uimage/lan.png" alt=""/></li>'+
                                    '<li><span>Mac</span><span>' + datas.MultiapNode[i].nbal.split(";")[j] + '</span></li>' +
                                    // '<li><span>信号</span><span>'+neighborlistinfo[2]+'</span></li>'+
                                    '</ul>' +
                                    '</div>' +
                                    '</div>';
                                num1++;
								ttt.push(datas.MultiapNode[i].nbal.split(";")[j]);
                        //     }
                        }
                        
                        TopologyAgentstr = TopologyAgentstr + TopologyAgenti;
                        document.getElementById('TopologyAgent').innerHTML = TopologyAgentstr;
                        document.getElementById('TopologyAgent').style.width = parseInt(num1 * 222) + "px";
                    }
                }
            //第三级 所有树状第二级设备下串联设备
            if(document.getElementsByClassName("mesh_topology_agent").length != datas.MultiapNode.length-1)
            {
                var TopologyAgenti = "";
                var TopologyAgentstr = "";
                var num2 = 0;
                for (var k = 0; k < datas.MultiapNode.length; k++) {
		             for(var s = 0; s < ttt.length; s++){
                        if (ttt[s] == datas.MultiapNode[k].al) {
                            for(var l = 0;l < datas.MultiapNode[k].nbal.split(";").length -1; l++){
                                 if(document.getElementsByClassName("control_info")[0].textContent.split("c")[1] != datas.MultiapNode[k].nbal.split(";")[l])
                                 {
                                    var TopologyAgenti = '' +
                                        '<div class="mesh_topology_agent_box">' +
                                        '<div class="agent_line"></div>' +
                                        '<div class="mesh_topology_agent">' +
                                        '<div class="control_logo">' +
                                        '<p>从AP</p>' +
                                        '<img src="uimage/agent.png" alt=""/>' +
                                        '</div>' +
                                        '<ul class="control_info">' +
                                        // '<li><span>LAN</span><img src="uimage/lan.png" alt=""/></li>'+
                                        '<li><span>Mac</span><span>' + datas.MultiapNode[k].nbal.split(";")[l] + '</span></li>' +
                                        // '<li><span>信号</span><span>'+neighborlistinfo[2]+'</span></li>'+
                                        '</ul>' +
                                        '</div>' +
                                        '</div>';
                                    num2++;
                                 }
                            }
                            TopologyAgentstr = TopologyAgentstr + TopologyAgenti;
                            document.getElementById('TopologyAgent1').innerHTML = TopologyAgentstr;
                            document.getElementById('TopologyAgent1').style.width = "222px";
                        }
                    }
                }
            }    
        }
	}
	else
	{
		// $("#WlanMeshStatus").hide();
        // showhide("meshtype",0);
        showhide("wifissidrole",0);
        document.getElementsByClassName("mesh_topology")[0].outerHTML ="";
        // showhide("wifissidname",0);
        // showhide("wifissidpassword",0);
        // showhide("wifibackssidname",0);
        // showhide("wifibackssidpassword",0);
	}
    initSelect();
}
	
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
    }
    else{
        showhide("meshtype",0);
        showhide("wifissidrole",0);
    }
}
//Step3.校验参数合法性
function checkForm(formid,button_id)
{
    if(_L_mesh_role_label1.value != 2 && meshenable.checked)
    {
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
    }
	return true;
}

//Step4.拼Form
function createForm(formid,button_id)
{
	$('#'+formid ).empty();
	var docForm = document.getElementById(formid);
	var temp = "";
	if ("meshenable" == button_id )
	{
		if (  $('#'+ button_id ).is(":checked") )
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

function initStyle()
{
	$("#saveMeshCfg").on('click',function(){
		submitForm('',"meshenable");
		$("#lean_overlay").click();
	});
}