/*
Step1. 在uajax文件夹中对应的HTML文件中 拼接JSON数据，用于获取设备中的实时值
拼接注意使用JSON的格,使用 {} 包括所有的内容，请参考 nm_wifi_json.html
*/

var errmsg = new Array();
errmsg[1] = _L_errmsg_1;
errmsg[2] = _L_errmsg_2;
errmsg[3] = _L_errmsg_3;
errmsg[4] = _L_errmsg_4;
errmsg[5] = _L_errmsg_5;
errmsg[6] = _L_errmsg_6;

//Step2. 根据现有值初始化页面各元素
function initPages(data)
{
    datas = data;
    //console.log(datas);
    if(datas.deviceInfoList[0].X_BROADCOM_COM_AutoDetectEnable == 1)
    {
        //self.location='gd_setroute.htm';
        $("#index").show();
    }
    else
    {
        $("#index").show();
    }

    if(datas.errCode[0] != 0)
    {
        document.getElementById('_L_indexnew_loginMsg').innerHTML = errmsg[1];
        $("#go").click();
    }
    /*else
    {
        $("#_L_indexnew_loginMsg").hide();
    }
    */
    // if(datas.loginFlag[0] == 1 )
    // {
    //     if(datas.errCode[0] != 0)
    //     {
    //         document.getElementById('_L_indexnew_loginMsg').innerHTML = errmsg[1];
    //         $("#_L_indexnew_loginMsg").show();
    //     }else
    //     {
    //         $("#_L_indexnew_loginMsg").hide();
    //         self.location='st_routeinfo.htm';
    //     }
    // }
    if(datas.loginFlag[0] == 0 )
    {
        $("#_L_indexnew_loginMsg").hide();
        self.location='indexnew.htm';
    }

}

//Step3.校验参数合法性
function checkForm(formid, button_id)
{

    return true;
}

//Step4.拼Form
function createForm(formid, button_id)
{

    var b = new Base64();
    var passwordVal = "";
    var submitForm = document.getElementById(formid);
    submitForm.appendChild(widget.createNewElem('username', datas.loginCfgList[0].AdminUserName));
    passwordVal = b.encode(password.value);
    submitForm.appendChild(widget.createNewElem('password', passwordVal));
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
    $("#docommit").on('click',function(){
        if ( checkForm() )
        {
            submitForm(NULL,NULL);
        }
    });

    $("#password").keydown(function (e) {
        var curKey = e.which;
        if (curKey == 13) {
            submitForm(NULL,NULL);
        }
    });

    $('#password').bind('input propertychange', function()
    {
        if ( $('#password').val().length )
        {
            $("#docancel").show();
        }
        else
        {
            $("#docancel").hide();
        }
    })


    $("#docancel").on('click',function(){
        $("#password").val("");
        $("#docancel").hide();
    });

}
