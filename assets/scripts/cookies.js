function setCookie( name, value, expiredays ) {
    var todayDate = new Date();
    todayDate.setDate( todayDate.getDate() + expiredays ); 
    document.cookie = name + "=" + escape( value ) + "; path=/; expires=" + todayDate.toGMTString() + ";"
}

function closePop0() {
    if ( document.pop_form0.chkbox.checked){
        setCookie( "home_popup0", "done" , 1 );
    }
    document.all['layer_popup0'].style.visibility = "hidden";
}

function closePop1() {
    if (document.pop_form1.chkbox.checked){
        setCookie( "home_popup1", "done" , 1 );
    }
    document.all['layer_popup1'].style.visibility = "hidden";
}

function closePop2() {
    if (document.pop_form2.chkbox.checked){
        setCookie( "leaderboard_popup2", "done", 1 );
    }
    document.all['layer_popup2'].style.visibility = "hidden";
}

cookiedata = document.cookie;   

if (document.getElementById('layer_popup0')) {
    document.getElementById('layer_popup0').style.visibility =
        cookiedata.indexOf("home_popup0=done") < 0 ? "visible" : "hidden";
}

if (document.getElementById('layer_popup1')) {
    document.getElementById('layer_popup1').style.visibility =
        cookiedata.indexOf("home_popup1=done") < 0 ? "visible" : "hidden";
}

if (document.getElementById('layer_popup2')) {
    document.getElementById('layer_popup2').style.visibility =
        cookiedata.indexOf("leaderboard_popup2=done") < 0 ? "visible" : "hidden";
}
