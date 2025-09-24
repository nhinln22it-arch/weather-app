import { useState } from "react";
import axios from "axios";

function App() {
    const [city, setCity] = useState("");
    const [current, setCurrent] = useState(null);
    const [forecast, setForecast] = useState([]);
    const [status, setStatus] = useState("Ready");

    const apiKey = "5565a5cd94f81bea49325ed6aa5be60a"; // Thay bằng API Key OpenWeatherMap

    const getWeather = async () => {
        if (!city) {
            alert("Nhập tên thành phố!");
            return;
        }
        setStatus("Loading...");

        try {
            // Lấy thời tiết hiện tại
            const currResp = await axios.get(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=vi`
            );
            setCurrent({
                city: currResp.data.name,
                temp: currResp.data.main.temp,
                desc: currResp.data.weather[0].description,
                icon: `https://openweathermap.org/img/wn/${currResp.data.weather[0].icon}@2x.png`,
            });

            // Lấy dự báo 5 ngày (mỗi ngày 1 item)
            const foreResp = await axios.get(
                `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric&lang=vi`
            );

            // Lấy 5 item đầu tiên để dự báo
            setForecast(
                foreResp.data.list.slice(0, 5).map(f => ({
                    date: f.dt_txt,
                    temp: f.main.temp,
                    desc: f.weather[0].description,
                    icon: `https://openweathermap.org/img/wn/${f.weather[0].icon}@2x.png`,
                }))
            );

            setStatus("Hoàn tất");
        } catch (err) {
            alert("Lỗi: " + err.message);
            setStatus("Error");
        }
    };

    return (
        <div className="container">
            <h1>Weather App</h1>

            {/* Input + Button */}
            <div className="input-group">
                <input
                    value={city}
                    onChange={e => setCity(e.target.value)}
                    placeholder="Nhập tên thành phố"
                />
                <button onClick={getWeather}>Xem thời tiết</button>
            </div>

            {/* Status bar */}
            <p className="status">Status: {status}</p>

            {/* Thời tiết hiện tại */}
            {current && (
                <div className="current">
                    <h2>{current.city}</h2>
                    <p>{current.temp.toFixed(1)} °C</p>
                    <p>{current.desc}</p>
                    <img src={current.icon} alt="icon" />
                </div>
            )}

            {/* Dự báo 5 ngày */}
            {forecast.length > 0 && (
                <div className="forecast">
                    <h3>Dự báo 5 ngày</h3>
                    <table>
                        <thead>
                            <tr>
                                <th>Ngày</th>
                                <th>Nhiệt độ</th>
                                <th>Mô tả</th>
                                <th>Icon</th>
                            </tr>
                        </thead>
                        <tbody>
                            {forecast.map((f, i) => (
                                <tr key={i}>
                                    <td>{f.date}</td>
                                    <td>{f.temp.toFixed(1)} °C</td>
                                    <td>{f.desc}</td>
                                    <td>
                                        <img src={f.icon} alt="icon" width={50} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default App;
