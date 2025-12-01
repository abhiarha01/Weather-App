import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SevereColdIcon from '@mui/icons-material/SevereCold';
import SunnyIcon from '@mui/icons-material/Sunny';

export default function InfoBox({info}){
    let INIT_URL="https://images.unsplash.com/photo-1603288967520-f3e04381dc02?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2xvdWR5JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D ";
    let COLD_URL="https://images.unsplash.com/photo-1612208695882-02f2322b7fee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
    let HOT_URL="https://images.unsplash.com/photo-1493936734716-77ba6da66365?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fEhPVCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
    let RAIN_URL="https://images.unsplash.com/photo-1620892204299-c4f683ba98d0?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    return(
        <div className="InfoBox">
            
            <div className='card'>
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={
            info.humidity>80 && info.temp-273.15<15? COLD_URL
            : info.humidity>80 ? RAIN_URL
            :info.temp-273.15>15? HOT_URL
            : COLD_URL}
        title="Weather Card"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}{
             info.humidity>80 && info.temp-273.15<15? <SevereColdIcon/>
            : info.humidity>80 ? <ThunderstormIcon/>
            :info.temp-273.15>15? <SunnyIcon/>
            : <SevereColdIcon/>
            
          }
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
         <p>temperature={(info.temp-273.15).toFixed(2)}&deg;C</p>
         <p>humidity={info.humidity}</p>
         <p>temp MIN={(info.tempMin-273.15).toFixed(2)}&deg;C</p>
         <p>temp MAX={(info.tempMax-273.15).toFixed(2)}&deg;C</p>
         <p>The weather is described as <i>{info.weather}</i> and feels like {(info.feelslike-273.15).toFixed(2)}&deg;C</p>
        </Typography>
      </CardContent>
    
    </Card>
    </div>
        </div>
    );
}