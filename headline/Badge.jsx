import portraitUrl from "../assets/images/amy.jpg";
import Lanyard from './Lanyard';
import scenery from '../assets/images/landscape.png';

async function load(src) {
  const img = new Image();
  img.src = src;
  await img.decode();
  return img;
}

function face(land, portrait, back) {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 900;
  const g = c.getContext('2d');
  g.fillStyle = back ? '#203d32' : '#f9f6e8';
  g.fillRect(0,0,640,900);
  const label = (text, y, font, color) => {
    g.font = font;
    g.textAlign = 'center';
    g.fillStyle = color;
    g.fillText(text,320,y);
  };
  if (back) {
    label('AA',415,'italic 218px Georgia','#fff9df');
    label('C O R N E L L   /   2 0 3 0',510,'bold 28px monospace','#dfedb4');
    g.imageSmoothingEnabled = false;
    g.drawImage(land,0,669,640,231);
  } else {
    label('C O R N E L L    •    2 0 3 0',105,'bold 26px monospace','#39553b');
    g.save();
    g.beginPath();
    g.roundRect(34,148,572,496,18);
    g.clip();
    const img = portrait || land;
    const scale = Math.max(572/img.width,496/img.height);
    const w = img.width*scale, h = img.height*scale;
    g.imageSmoothingEnabled = !!portrait;
    g.drawImage(img,320-w/2,396-h/2,w,h);
    g.restore();
    label('Amy Ai',770,'104px Georgia','#203d32');
    label('Computer Science',838,'bold 34px monospace','#476747');
  }
  return c.toDataURL();
}

export async function badge() {
  const landscape = await load(scenery);
  const portrait = await load(portraitUrl);
  const front = face(landscape,portrait,false);
  const back = face(landscape,null,true);
  return <>
    <img className="badge-flat" src={front} alt="Amy Ai, Computer Science at Cornell" />
    <Lanyard frontImage={front} backImage={back} strapColor="#31553b" strapWidth={1.1}
      metal="silver" size={0.67} strapLength={0.36} finish="matte" breeze={0.18} damping={0.32} />
  </>;
}
