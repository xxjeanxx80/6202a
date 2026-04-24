var ScrollBar = {

            value: 20,
            maxValue: 100,
            step: 1,
            currentX: 0,
            Initialize: function () {

                this.GetValue();
                $("#scroll_Track").css("width", this.currentX + 2 + "px");
                $("#scroll_Thumb").css("margin-left", (this.currentX - 25 )+ "px");

                //$("#scrollBarTxt").html(ScrollBar.value + "/" + ScrollBar.maxValue);
				$("#scrollBarTxt").html( (ScrollBar.value/ScrollBar.maxValue*100) + "%");

            },          

            GetValue: function () {
                this.currentX = $("#scrollBar").width() * (this.value / this.maxValue);
            }
}



/*
Step1. 在uajax文件夹中对应的HTML文件中 拼接JSON数据，用于获取设备中的实时值
拼接注意使用JSON的格,使用 {} 包括所有的内容，请参考 nm_wifi_json.html
*/

//Step2. 根据现有值初始化页面各元素
function initPages(data)
{
	datas = data;
	console.log(datas);

	ScrollBar.value = 75;
    ScrollBar.Initialize();

	//setTimeout(submitForm,1000)
}

//Step3.校验参数合法性
function checkForm(button_id)
{


}

//Step4.拼Form
function createForm(button_id)
{  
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
	var timer ="";
	timer = setInterval(function(){
		clearInterval(timer);
		self.location='indexnew.htm';
	},3000);//<----定时时间间隔，单位毫秒
}
