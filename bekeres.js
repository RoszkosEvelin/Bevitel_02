function kuldes(){

    let nev=document.getElementById('nev').value
    let iszam=document.getElementById('iszam').value
    let varos=document.getElementById('varos').value
    let kozterulet=document.getElementById('kozterulet').value
    let hazszam=document.getElementById('hazszam').value


    localStorage.setItem('nev',nev)
    localStorage.setItem('iszam',iszam)
    localStorage.setItem('varos',varos)
    localStorage.setItem('kozterulet',kozterulet)
    localStorage.setItem('hazszam',hazszam)


    if(localStorage.getItem(nev)==null){
       document.getElementById("error").innerHTML="Nincs adat"
       document.getElementById("adatok").style.visibility=`hidden`

    }
    else{
    document.getElementById("adatok").style.visibility=`visible`
    document.getElementById("nev-space").innerHTML=localStorage.getItem('nev')
    document.getElementById("iszam-space").innerHTML=localStorage.getItem('iszam')
    document.getElementById("varos-space").innerHTML=localStorage.getItem('varos')
    document.getElementById("kozterulet-space").innerHTML=localStorage.getItem('kozterulet')
    document.getElementById("hazszam-space").innerHTML=localStorage.getItem('hazszam')
    }

}

function torles(){
    localStorage.clear()
    document.getElementById("adatok").style.visibility=`hidden`
    document.getElementById('nev').value=""
    document.getElementById('iszam').value=""
    document.getElementById('varos').value=""
    document.getElementById('kozterulet').value=""
    document.getElementById('hazszam').value=""
}
