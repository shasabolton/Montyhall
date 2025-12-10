
var stayWinsSpan=document.createElement("p");
stayWinsSpan.innerHTML="stay wins: 0/0";
document.body.append(stayWinsSpan);

var swapWinsSpan=document.createElement("p");
swapWinsSpan.innerHTML="swap wins: 0/0";
document.body.append(swapWinsSpan);


class MontyHall{
  constructor(){
    this.n=3;
    this.score=0;
    this.win="car";
    this.loose="goat";
    this.choiceIndex;
    this.swapIndex;
    this.winIndex;
    this.numPress=0;
    this.swapWins=0;
    this.swapPlays=0;
    this.stayWins=0;
    this.stayPlays=0;
    this.gui={};
    
    this.setBoxes();
    this.makeGui();
    console.log(this);
  }
  
  setBoxes(){
    this.winIndex= Math.floor(Math.random()*this.n);
  }
  
  choose(i){
    var strategy;
    if(i==this.choiceIndex&&this.numPress<3){
      this.stayPlays++;
      strategy="stay";
    }
    if(i!=this.choiceIndex&&this.choiceIndex!=undefined&&this.numPress<3){
      this.swapPlays++;
      strategy="swap";
    }
    this.numPress++;
    this.choiceIndex=i;
    if(this.numPress==1){
      this.setSwapIndex();
      this.display();
    }
    else{
    
      var secondButton=document.getElementById(this.choiceIndex);
      if(secondButton.id==this.winIndex){
        secondButton.innerHTML=this.win;
        secondButton.style.backgroundColor="green";
        if(this.numPress==2){
          if(strategy=="swap"){
            this.swapWins++;
            //swapWinsSpan.innerHTML="swap wins: "+this.swapWins+"/"+this.swapPlays;
          }
          else if(strategy=="stay"){
            this.stayWins++;
          }
        }
        //stayWinsSpan.innerHTML="stay wins: "+this.stayWins+"/"+this.stayPlays;
      }
      else{
        secondButton.innerHTML=this.loose   ;
      }
      swapWinsSpan.innerHTML="swap wins: "+this.swapWins+"/"+this.swapPlays;
      stayWinsSpan.innerHTML="stay wins: "+this.stayWins+"/"+this.stayPlays;
    }
  }
  
  setSwapIndex(){
    if(this.choiceIndex!=this.winIndex){
      this.swapIndex=this.winIndex;
    }
    else{
      this.swapIndex=this.choiceIndex;
      while(this.swapIndex==this.choiceIndex){
        this.swapIndex= Math.floor(Math.random()*this.n);
      }
    }
   // alert(this.swapIndex);
  }
  
  swap(){
    this.choiceIndex=this.swapIndex;
  }
  
  reveal(){
    
  }
  
  display(){
    for(var j=0;j<this.n;j++){
          if(j==this.choiceIndex){
            document.getElementById(j).style.backgroundColor="yellow";
          }
          else if(j!=this.swapIndex){
            document.getElementById(j).innerHTML=this.loose;
          }
          else{
            document.getElementById(j).style.backgroundColor="light-grey";
          }
        }
  }
  
  reset(){
    this.setBoxes();
    this.choiceIndex=undefined;
    this.strategy=undefined;
    this.numPress=0;
    for(var i=0;i<this.gui.buttons.length;i++){
      this.gui.buttons[i].innerHTML=i;
      this.gui.buttons[i].style.backgroundColor="white";
    }
  }
  
  makeGui(){
    this.gui.buttons=[];
    this.gui.div=document.createElement("div");
    document.body.append(this.gui.div);
    for(var i=0;i<this.n;i++){
      var button= document.createElement("button");
      this.gui.buttons.push(button);
      button.style.width="100px";
      button.style.aspectRatio=1;
      button.id=i;
      button.innerHTML=i;
      this.gui.div.append(button);
      button.onclick=function(e){
        this.choose(e.target.id);
      }.bind(this);
      
     //temporary
      if(i==this.winIndex){
         //button.innerHTML+=this.win;
      }
      else{
        //button.innerHTML+=this.loose;
      }
    }
    var resetButton= document.createElement("button");
    resetButton.innerHTML="reset";
    document.body.append(resetButton);
    resetButton.onclick=function(){
        this.reset();
    }.bind(this);

  }
}

var mont= new MontyHall();

