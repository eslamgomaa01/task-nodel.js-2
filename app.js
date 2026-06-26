const forecast = require("./data1/forecast");
const geocode = require("./data1/geocode");

// سحب اسم البلد من الـ Terminal
const country = process.argv[2];

// التأكد إن المستخدم دخل اسم البلد في الـ Terminal
if (!country) {
    console.log("Please provide a country name in the terminal.");
} else {
    // استدعاء دالة geocode أولاً
    geocode(country, (error, data) => {
        if (error) {
            return console.log("ERROR : ", error);
        }

        // لو نجح، نستدعي دالة forecast بالبيانات اللي رجعت
        forecast(data.latitude, data.longtitude, (error, forecastData) => {
            if (error) {
                return console.log("ERROR : ", error);
            }

            // طباعة الإحداثيات
            console.log("DATA : ", data); 
            // طباعة حالة الطقس
            console.log("DATA : ", forecastData); 
        });
    });
}




  
  


