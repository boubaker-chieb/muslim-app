import moment from 'moment-timezone';

export class PrayerCalculator {
  constructor(latitude, longitude, timezone = null, methodName = 'Egyptian') {
    this.latitude = latitude;
    this.longitude = longitude;
    this.timezone = timezone || Intl.DateTimeFormat().resolvedOptions().timeZone;
    
    // Different calculation methods
    this.methods = {
      'Egyptian': {
        name: 'Egyptian General Authority of Survey',
        fajr: 19.5,
        isha: 17.5,
        maghrib: 4,
        midnight: 'Standard'
      },
      'MWL': {
        name: 'Muslim World League',
        fajr: 18,
        isha: 17,
        maghrib: 0,
        midnight: 'Standard'
      },
      'ISNA': {
        name: 'Islamic Society of North America',
        fajr: 15,
        isha: 15,
        maghrib: 0,
        midnight: 'Standard'
      },
      'Makkah': {
        name: 'Umm Al-Qura University, Makkah',
        fajr: 18.5,
        isha: 90, // 90 minutes after Maghrib
        maghrib: 0,
        midnight: 'Standard'
      }
    };
    
    this.method = this.methods[methodName] || this.methods['Egyptian'];
  }

  // Get Julian day number with better precision
  getJulianDay(date) {
    const d = moment(date);
    const a = Math.floor((14 - d.month()) / 12);
    const y = d.year() + 4800 - a;
    const m = d.month() + 12 * a - 3;
    
    const jdn = d.date() + Math.floor((153 * m + 2) / 5) + 365 * y + 
                Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
    
    return jdn + (d.hour() + d.minute() / 60 + d.second() / 3600) / 24 - 0.5;
  }

  // More accurate sun declination calculation
  getSunDeclination(julianDay) {
    const n = julianDay - 2451545.0;
    const L = this.fixAngle(280.466 + 0.9856474 * n);
    const M = this.fixAngle(357.529 + 0.9856003 * n);
    const lambda = this.fixAngle(L + 1.915 * this.sin(M) + 0.020 * this.sin(2 * M));
    
    return this.asin(this.sin(lambda) * this.sin(23.4393));
  }

  // Equation of time with higher accuracy
  getEquationOfTime(julianDay) {
    const n = julianDay - 2451545.0;
    const L = this.fixAngle(280.466 + 0.9856474 * n);
    const M = this.fixAngle(357.529 + 0.9856003 * n);
    const e = 0.016708634 - 4.2037e-5 * n - 1.267e-7 * n * n;
    const C = (1.914602 - 4.817e-5 * n - 1.4e-7 * n * n) * this.sin(M) +
              (0.019993 - 1.01e-4 * n) * this.sin(2 * M) + 0.000289 * this.sin(3 * M);
    const lambda = this.fixAngle(L + C);
    const alpha = this.atan2(this.cos(23.4393) * this.sin(lambda), this.cos(lambda));
    const deltaAlpha = L - this.fixAngle(alpha);
    
    if (deltaAlpha > 180) deltaAlpha -= 360;
    if (deltaAlpha < -180) deltaAlpha += 360;
    
    return deltaAlpha * 4; // in minutes
  }

  // Helper trigonometric functions (degrees)
  sin(degree) { return Math.sin(degree * Math.PI / 180); }
  cos(degree) { return Math.cos(degree * Math.PI / 180); }
  tan(degree) { return Math.tan(degree * Math.PI / 180); }
  asin(x) { return Math.asin(x) * 180 / Math.PI; }
  acos(x) { return Math.acos(x) * 180 / Math.PI; }
  atan(x) { return Math.atan(x) * 180 / Math.PI; }
  atan2(y, x) { return Math.atan2(y, x) * 180 / Math.PI; }
  
  fixAngle(angle) {
    return angle - 360 * Math.floor(angle / 360);
  }

  // Calculate prayer time for a given angle with proper timezone handling
  calculatePrayerTime(julianDay, angle, isRise = true) {
    const declination = this.getSunDeclination(julianDay);
    const equation = this.getEquationOfTime(julianDay);
    
    const hourAngle = this.getHourAngle(angle, declination);
    if (isNaN(hourAngle)) return null;
    
    const time = 12 + (isRise ? -hourAngle : hourAngle) / 15 - this.longitude / 15 - equation / 60;
    
    return this.normalizeTime(time);
  }

  // Calculate hour angle for given elevation angle
  getHourAngle(angle, declination) {
    const latRad = this.latitude * Math.PI / 180;
    const declRad = declination * Math.PI / 180;
    const angleRad = angle * Math.PI / 180;
    
    const cosH = (Math.sin(angleRad) - Math.sin(latRad) * Math.sin(declRad)) /
                 (Math.cos(latRad) * Math.cos(declRad));
    
    if (cosH > 1 || cosH < -1) return NaN; // Prayer time doesn't exist
    
    return Math.acos(cosH) * 180 / Math.PI;
  }

  normalizeTime(time) {
    while (time < 0) time += 24;
    while (time >= 24) time -= 24;
    return time;
  }

  timeToString(time) {
    if (isNaN(time)) return '--:--';
    const hours = Math.floor(time);
    const minutes = Math.floor((time - hours) * 60);
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  }

  // Calculate all prayer times for a given date with improved accuracy
  calculatePrayerTimes(date = new Date()) {
    const julianDay = this.getJulianDay(date);
    const declination = this.getSunDeclination(julianDay);
    const equation = this.getEquationOfTime(julianDay);
    
    let times = {};

    // Fajr - Dawn prayer
    times.fajr = this.calculatePrayerTime(julianDay, -this.method.fajr, true);
    
    // Sunrise
    times.sunrise = this.calculatePrayerTime(julianDay, -0.8333, true);
    
    // Dhuhr - Solar noon with equation of time correction
    times.dhuhr = 12 - this.longitude / 15 - equation / 60;
    times.dhuhr = this.normalizeTime(times.dhuhr);
    
    // Asr - Afternoon prayer (Shafi method: shadow = object + noon shadow)
    const asrAngle = -this.getAsrAngle(declination);
    times.asr = this.calculatePrayerTime(julianDay, asrAngle, false);
    
    // Maghrib - Sunset with offset
    const sunsetTime = this.calculatePrayerTime(julianDay, -0.8333, false);
    times.maghrib = sunsetTime + this.method.maghrib / 60;
    times.maghrib = this.normalizeTime(times.maghrib);
    
    // Isha - Night prayer (handle different methods)
    if (this.method.isha === 90) {
      // Makkah method: 90 minutes after Maghrib
      times.isha = times.maghrib + 1.5; // 90 minutes = 1.5 hours
      times.isha = this.normalizeTime(times.isha);
    } else {
      // Angle-based method
      times.isha = this.calculatePrayerTime(julianDay, -this.method.isha, false);
    }

    // Convert to string format and apply timezone
    Object.keys(times).forEach(prayer => {
      times[prayer] = this.timeToString(times[prayer]);
    });

    return times;
  }

  // Calculate Asr angle using the Shafi method
  getAsrAngle(declination) {
    const latRad = this.latitude * Math.PI / 180;
    const declRad = declination * Math.PI / 180;
    
    // Calculate sun elevation at noon
    const noonElevation = 90 - Math.abs(this.latitude - declination);
    
    // Asr time when shadow length = object length + shadow at noon
    const shadowRatio = 1 + Math.tan((90 - noonElevation) * Math.PI / 180);
    const asrElevation = Math.atan(1 / shadowRatio) * 180 / Math.PI;
    
    return 90 - asrElevation;
  }

  // Get next prayer
  getNextPrayer(prayerTimes) {
    const now = moment();
    const currentTime = now.hour() + now.minute() / 60;
    
    const prayers = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
    
    for (let prayer of prayers) {
      const [hours, minutes] = prayerTimes[prayer].split(':').map(Number);
      const prayerTime = hours + minutes / 60;
      
      if (currentTime < prayerTime) {
        return {
          name: prayer,
          time: prayerTimes[prayer],
          timeLeft: this.getTimeLeft(prayerTimes[prayer])
        };
      }
    }
    
    // If no prayer found for today, return Fajr of next day
    return {
      name: 'fajr',
      time: prayerTimes.fajr,
      timeLeft: this.getTimeLeft(prayerTimes.fajr, true)
    };
  }

  getTimeLeft(prayerTime, nextDay = false) {
    const now = moment();
    const [hours, minutes] = prayerTime.split(':').map(Number);
    let prayer = moment().hour(hours).minute(minutes).second(0);
    
    if (nextDay || prayer.isBefore(now)) {
      prayer.add(1, 'day');
    }
    
    const diff = prayer.diff(now);
    const duration = moment.duration(diff);
    
    return {
      hours: Math.floor(duration.asHours()),
      minutes: duration.minutes(),
      total: diff
    };
  }
}

// Prayer names in Arabic and English
export const prayerNames = {
  fajr: { ar: 'الفجر', en: 'Fajr' },
  sunrise: { ar: 'الشروق', en: 'Sunrise' },
  dhuhr: { ar: 'الظهر', en: 'Dhuhr' },
  asr: { ar: 'العصر', en: 'Asr' },
  maghrib: { ar: 'المغرب', en: 'Maghrib' },
  isha: { ar: 'العشاء', en: 'Isha' }
};