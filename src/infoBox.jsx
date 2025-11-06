import './infobox.css'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

export default function InfoBox({info}){
    let imgLink="https://wallpapercave.com/wp/FiBOHFl.jpg"
    return (
        <div className='infoCont'>
            <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                    sx={{ height: 140 }}
                    image={imgLink}
                    title="green iguana"
                />
                <CardContent className='card'>
                    <Typography gutterBottom variant="h5" component="div">
                        {info.city}
                    </Typography>
                    <Typography component={"span"} variant="body2" sx={{ color: 'text.secondary' }}>
                    <div className='humid'>
                    <p className='norm'>Temperature {info.temp}&deg;C</p><hr />
                    <p className='max'>Max Temp {info.temp_max}&deg;C</p> <hr />
                    <p className='min'>Min Temp {info.temp_min}&deg;C</p>
                    </div>
                    <div >
                    <p className='box'> Humidity : <span style={{color: "black"}}>{info.humidity}%</span></p>
                    <p className='box'>Pressure : <span style={{color: "black"}}>{info.pressure}</span></p>
                    <p className='box'>feels_like: <span style={{color: "black"}}>{info.feelsLike}&deg;C</span></p>
                    <p className='box'>Weather can be described as &nbsp;<span style={{color: "black"}}>"{info.weatherDesc}"</span >&nbsp; today</p>
                    </div>
                    </Typography>
                </CardContent>
            </Card>
        </div>
    )
}