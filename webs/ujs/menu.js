var g_navList = {	
	"menus" : [
		{
			"name" : _L_Menu1_route_status, 
			"link" : "st_routeinfo.htm",
			"display" : true,
			"L2":"status",
			"menuL2" : [
				{
					"name" : _L_Menu2_RS_device,
					"id":"devicesinfo",
					"link" : "st_devicesinfo.htm",
					"display" : false,
					"desc" : null,
					"tips" : null
				},
				{
					"name" : _L_Menu2_RS_router, 
					"id":"routeinfo",
					"link" : "st_routeinfo.htm",
					"display" : false,
					"desc" : null,
					"tips" : null
				},				
				{
					"name" : _L_Menu2_RS_internet,
					"id":"networkinfo",
					"link" : "st_networkinfo.htm",
					"display" : false,
					"desc" : null,
					"tips" : null
				}
			]
		},
		// {
		// 	"name" : _L_Menu1_store_status,
		// 	"link" : "store.htm",
		// 	"display" : true,
		// 	"L2":"store",
		// 	"menuL2" : [
		// 		{
		// 			"name" : _L_Menu2_SS_storage,
		// 			"id":"store",
		// 			"link" : "store.htm",
		// 			"display" : false,
		// 			"desc" : null,
		// 			"tips" : null
		// 		}
		// 	],
		// 	"desc" : null,
		// 	"tips" : null
		// },
		{
			"name" : _L_Menu1_common_management, 
			"link" : "nm_wifi.htm",
			"display" : true,
			"L2":"normal",
			"menuL2" : [
				{
					"name" : _L_Menu2_CM_wireless_config,
					"id":"nm_wifi",
					"link" : "nm_wifi.htm",
					"display" : true,
					"desc" : null,
					"tips" : null
				},
				{
					"name" : _L_Menu2_CM_surface_config,
					"id":"nm_surface",
					"link" : "nm_surface.htm",
					"display" : true,
					"desc" : null,
					"tips" : null
				},
				{
					"name" : _L_Menu2_CM_itv_config,
					"id":"nm_itv",
					"link" : "nm_itv.htm",
					"display" : true,
					"desc" : null,
					"tips" : null
				},
				{
					"name" : _L_Menu2_CM_security_config,
					"id":"nm_security",
					"link" : "nm_security.htm",
					"display" : true,
					"desc" : null,
					"tips" : null
				},
				{
					"name" : _L_Menu2_CM_lan_config, 
					"id":"nm_lan",
					"link" : "nm_lan.htm",
					"display" : true,
					"desc" : null,
					"tips" : null
				},
				{
					"name" : _L_Menu2_CM_system_config, 
					"id":"nm_system",					
					"link" : "nm_system.htm",
					"display" : true,
					"desc" : null,
					"tips" : null
				}

			]
		},
		{
			"name" : _L_Menu1_advanced_config, 
			"link" : "adv_qos.htm",
			"display" : true,
			"L2":"advance",
			"menuL2" : [
				{
					"name" : _L_Menu2_AC_qos_config,
					"id":"adv_qos",		
					"link" : "adv_qos.htm",
					"display" : true,
					"desc" : null,
					"tips" : null
				},
				{
					"name" : "组网",
					"id":"adv_dhcp",		
					"link" : "adv_dhcp.htm",
					"display" : true,
					"desc" : null,
					"tips" : null
				},
				// {
				// 	"name" : "DDNS",
				// 	"id":"adv_ddns",
				// 	"link" : "adv_ddns.htm",
				// 	"display" : true,
				// 	"desc" : null,
				// 	"tips" : null
				// },
				{
					"name" : _L_Menu2_AC_nat_config, 
					"id":"adv_nat",		
					"link" : "adv_nat.htm",
					"display" : false,
					"desc" : null,
					"tips" : null
				},
				{
					"name" : "MESH",
					"id":"adv_mesh",		
					"link" : "adv_mesh.htm",
					"display" : true,
					"desc" : null,
					"tips" : null
				},
				{
					"name" : _L_Menu2_AC_others_config, 
					"id":"adv_others",		
					"link" : "adv_others.htm",
					"display" : true,
					"desc" : null,
					"tips" : null
				}
			]
		}
	]
};


function genFooter()
{
//	footer
	var $copyright = $('<font id="f_routename">'+_L_copyright+'</font>');
	$copyright.appendTo($("#footer"));	
}



function genTop(pathname)
{

	var table1 =	'<table class="table0">'+
					'	<tr>'+
					'		<td class="table0_td1"><img src="../uimage/login_logo_cm.png" alt="" class="logo_cm"/><a href="#" class="center ">TIANYI</a></td>'+
					'		<td class="table0_td2">';
		for(var i =  0 ; i < g_navList.menus.length ; i++ )
		{
			table1 += '			<a href="'+g_navList.menus[i].link+'">'+g_navList.menus[i].name+'</a>'

		};
		table1 +=	'		</td>'+
					'		<td class="table0_td33">'+
					'			<span><div class="smallicons triangle"></div></span>	'+
					'			<span class="configureuser">更多设置</span>'+
					'			<span><div class="devider center"></div></span>'+
					'			<a href="#" id="homelink" ><div class="smallicons cloudHome"></div></a>'+
					'		</td>'+
					'	</tr>'+
					'	</table>';
	var $topTable = $(table1);
	$topTable.appendTo($('#topframe'));
	
	$("#homelink").hide();
}

function genStatusMenu(pathname)
{
	var t_css1 = "redirect_unselect";
	var t_css2 = "redirect_unselect";
	var t_css3 = "redirect_unselect";

	var pic1 = "st_un_select";
	var pic2 = "st_un_select";
	var pic3 = "st_un_select";

	var hidden1 = "hidden";
	var hidden2 = "hidden";
	var hidden3 = "hidden";

	var link1 = g_navList.menus[0].menuL2[0].link;
	var link2 = g_navList.menus[0].menuL2[1].link;
	var link3 = g_navList.menus[0].menuL2[2].link;

	if(pathname.indexOf(g_navList.menus[0].menuL2[0].link) != -1 )
	{
		t_css1 = 'redirect_select';		
		pic1 =  "st_select";
		hidden1 = "";
	}
	else if(pathname.indexOf(g_navList.menus[0].menuL2[1].link) != -1 )
	{
		t_css2 = 'redirect_select';		
		pic2 =  "st_select";
		hidden2 = "";
	}
	else if(pathname.indexOf(g_navList.menus[0].menuL2[2].link) != -1 )
	{
		t_css3 = 'redirect_select';		
		pic3 =  "st_select";
		hidden3 = "";
	}

	var $table1 = $('<table class="table1">'+
		'<tr class="t1_tr1">'+
		'	<td class="t1_tr1_td1">'+
		'		<a href="'+link1+'" ><div class="status st_devicesinfo"></div></a>'+
		'	</td>'+
		'	<td class="t1_tr1_td2">'+
		'		<div class="desc_up">'+
		'			<span id="upstatus">'+_L_Menu2_Status_upstream_speed +' 0MB/s</span>'+
		'		</div>'+
		'		<div class="desc_hr">'+
		'			<hr>'+
		'		</div>'+
		'		<div class="desc_down">'+
		'			<span id="downstatus">'+ _L_Menu2_Status_downstream_speed +' 0MB/s</span>'+
		'		</div>'+
		'	</td>'+
		'	<td class="t1_tr1_td1">'+
		'		<a href="'+link2+'" ><div class="status st_routeinfo"></div></a>'+
		'	</td>'+
		'	<td class="t1_tr1_td2">'+
		'		<div class="desc_up">'+
		'			<span id="wlan_2_4g_enable">2.4G '+ _L_Menu2_Status_wlan_enabled + '</span>'+
		'		</div>'+
		'		<div class="desc_hr">'+
		'			<hr>'+
		'		</div>'+
		'		<div class="desc_down">'+
		'			<span id="wlan_5g_enable">5G '+ _L_Menu2_Status_wlan_enabled + '</span>'+
		'		</div>'+
		'	</td>'+
		'	<td class="t1_tr1_td1">'+
		'		<a href="'+link3+'"><div class="status st_networkinfo"></div></a>'+
		'	</td>'+
		'</tr>'+
		'<tr class="t1_tr2">'+
		'	<td>'+
		'		<div class="'+t_css1+'">	'+ 
		'			<span><div class="left smallicons '+pic1+'"></div></span>'+
		'			<a class="st_a" href="'+g_navList.menus[0].menuL2[0].link+'">'+_L_Menu2_RS_device+'</a>'+
		'		</div>'+
		'	</td>'+
		'	<td></td>'+
		'	<td>'+
		'		<div class="'+t_css2+'">	'+
		'			<span><div class="left smallicons '+pic2+'"></div></span>'+
		'			<a class="st_a" href="'+g_navList.menus[0].menuL2[1].link+'">'+_L_Menu2_RS_router+'</a>'+
		'		</div>'+
		'	</td>'+
		'	<td></td>'+
		'	<td>'+
		'		<div class="'+t_css3+'">	'+
		'			<span><div class="left smallicons '+pic3+'"></div></span>'+
		'			<a class="st_a" href="'+g_navList.menus[0].menuL2[2].link+'">'+_L_Menu2_RS_internet+'</a>'+
		'		</div>'+
		'	</td>'+
		'</tr>'+
		'<tr class="t1_tr3">'+
		'	<td>' +
		//'<img src="uimage/triangle.png" class="select_triangle '+hidden1+'">' +
		'</td>'+
		'	<td></td>'+
		'	<td>' +
		//'<img src="uimage/triangle.png" class="select_triangle '+hidden2+'">' +
		'</td>'+
		'	<td></td>'+
		'	<td>' +
		//'<img src="uimage/triangle.png" class="select_triangle '+hidden3+'">' +
		'</td>'+
		'</tr>		'+
		'</table>');

	$table1.appendTo($("#menu2"));	
}


function genStoreMenu(pathname)
{
	
	var $table2 = $('<table class="table1">'+
		'<tr class="t1_tr1">'+
		'	<td class="t1_tr1_td3 wp40">'+
		'		<div class="store store_route"></div>'+
		'	</td>'+
		'	<td class="t1_tr1_td3 wp20">'+
		'		<div class="store store_link"></div>'+
		'	</td>'+
		'	<td class="t1_tr1_td3 wp40">'+
		'		<div class="store store_device"></div>'+
		'	</td>'+
		'<tr >'+   
		'	<td></td>'+
		'	<td></td>'+
		'	<td class="t1_tr2_td">'+
		'		<font id="usb_status">'+_L_Menu_storage_deteced+'</font>'+
		'	</td>'+
		'</tr>'+		
		'</table>');

	$table2.appendTo($("#menu2"));	

}

function genAdvanceMenu(pathname)
{
	
	var table3_ = '<table class="table1">';
		
		for ( var i = 0 ; i < g_navList.menus[2].menuL2.length ; i++ )
		{
			table3_	+= '<tr class="t1_tr1">';
			table3_ += '	<td class="t1_tr1_td1">';
			table3_ += '		<a href="'+ g_navList.menus[2].menuL2[i].link+'" >';
			table3_ += '			<div class="advance '+g_navList.menus[2].menuL2[i].id+'"></div>';
			table3_ += '		</a>';			
			table3_ += '		<a href="'+ g_navList.menus[2].menuL2[i].link+'" >';
			table3_ += '			<font>'+ g_navList.menus[2].menuL2[i].name+'</font>';
			table3_ += '		</a>';
			table3_ += '	</td>';
			table3_ +=  '</tr>';
		}
		table3_ +=  '</table>';

	var $table3 = $(table3_);
	$table3.appendTo($("#menu2"));

}

function genNormalMenu(pathname)
{
	
	var table2_ = '<table class="table1">';
		for ( var i = 0 ; i < g_navList.menus[1].menuL2.length ; i++ )
		{
			if(g_navList.menus[1].menuL2[i].link == "nm_itv.htm")
			{
				table2_ += '	<tr><td class="t1_tr1_td1">';
				table2_ += '		<a href="'+g_navList.menus[1].menuL2[i].link+'" >';
	
				table2_ += '			<div class="normal '+g_navList.menus[1].menuL2[i].id+'"></div>';
						
				table2_ += '		</a>';
				table2_ += '		<a href="'+g_navList.menus[1].menuL2[i].link+'" >';
				table2_ += '			<font>'+g_navList.menus[1].menuL2[i].name+'</font>';
				table2_ += '		</a>';
				table2_ += '	</td></tr>';
			}
			else{
				table2_ += '	<tr><td class="t1_tr1_td1">';
				table2_ += '		<a href="'+g_navList.menus[1].menuL2[i].link+'" >';
	
				table2_ += '			<div class="advance '+g_navList.menus[1].menuL2[i].id+'"></div>';
						
				table2_ += '		</a>';
				table2_ += '		<a href="'+g_navList.menus[1].menuL2[i].link+'" >';
				table2_ += '			<font>'+g_navList.menus[1].menuL2[i].name+'</font>';
				table2_ += '		</a>';
				table2_ += '	</td></tr>';
			}
		}
		
		table2_ +=  '</table>';

	var $table2 = $(table2_);
	$table2.appendTo($("#menu2"));

}

function genL2menus(path)
{
	for (var l1index = 0 ; l1index < g_navList.menus.length ; l1index++ )
	{
		for ( var l2index = 0 ; l2index < g_navList.menus[l1index].menuL2.length; l2index++ )
		{
			if ( path.indexOf(g_navList.menus[l1index].menuL2[l2index].link) != -1 )
			{
				//console.log(g_navList.menus[l1index].L2);
				if ( g_navList.menus[l1index].L2 == "status")
				{
					genStatusMenu(path);
					return;
				}
				else if ( g_navList.menus[l1index].L2 == "store")
				{
					genStoreMenu(path);
					return;
				}
				else if ( g_navList.menus[l1index].L2 == "normal")
				{
					genNormalMenu(path);					
					return;
				}
				else if ( g_navList.menus[l1index].L2 == "advance")
				{
					genAdvanceMenu(path);
					return;
				}
			}
		}
	}
}

$(document).ready(function(){
	genTop();
	genL2menus(location.href);
	genFooter();
});	