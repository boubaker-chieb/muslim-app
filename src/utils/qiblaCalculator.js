// Qibla calculation utilities
export class QiblaCalculator {
  // Kaaba coordinates
  static KAABA_LAT = 21.4225;
  static KAABA_LNG = 39.8262;

  /**
   * Calculate Qibla direction (bearing to Kaaba) from given coordinates
   * @param {number} lat - Current latitude
   * @param {number} lng - Current longitude
   * @returns {number} - Bearing in degrees (0-360)
   */
  static calculateQibla(lat, lng) {
    // Convert degrees to radians
    const lat1 = this.toRadians(lat);
    const lat2 = this.toRadians(this.KAABA_LAT);
    const deltaLng = this.toRadians(this.KAABA_LNG - lng);

    // Calculate bearing using the formula
    const y = Math.sin(deltaLng) * Math.cos(lat2);
    const x = Math.cos(lat1) * Math.sin(lat2) - 
              Math.sin(lat1) * Math.cos(lat2) * Math.cos(deltaLng);

    let bearing = Math.atan2(y, x);
    
    // Convert from radians to degrees
    bearing = this.toDegrees(bearing);
    
    // Normalize to 0-360 degrees
    bearing = (bearing + 360) % 360;
    
    return bearing;
  }

  /**
   * Calculate distance to Kaaba in kilometers
   * @param {number} lat - Current latitude
   * @param {number} lng - Current longitude
   * @returns {number} - Distance in kilometers
   */
  static calculateDistanceToKaaba(lat, lng) {
    const R = 6371; // Earth's radius in kilometers
    
    const lat1 = this.toRadians(lat);
    const lat2 = this.toRadians(this.KAABA_LAT);
    const deltaLat = this.toRadians(this.KAABA_LAT - lat);
    const deltaLng = this.toRadians(this.KAABA_LNG - lng);

    const a = Math.sin(deltaLat/2) * Math.sin(deltaLat/2) +
              Math.cos(lat1) * Math.cos(lat2) *
              Math.sin(deltaLng/2) * Math.sin(deltaLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

    return R * c;
  }

  /**
   * Get compass direction name based on bearing
   * @param {number} bearing - Bearing in degrees
   * @returns {object} - Direction in Arabic and English
   */
  static getCompassDirection(bearing) {
    const directions = [
      { ar: 'شمال', en: 'N', min: 0, max: 11.25 },
      { ar: 'شمال شرق', en: 'NNE', min: 11.25, max: 33.75 },
      { ar: 'شمال شرق', en: 'NE', min: 33.75, max: 56.25 },
      { ar: 'شرق شمال', en: 'ENE', min: 56.25, max: 78.75 },
      { ar: 'شرق', en: 'E', min: 78.75, max: 101.25 },
      { ar: 'شرق جنوب', en: 'ESE', min: 101.25, max: 123.75 },
      { ar: 'جنوب شرق', en: 'SE', min: 123.75, max: 146.25 },
      { ar: 'جنوب شرق', en: 'SSE', min: 146.25, max: 168.75 },
      { ar: 'جنوب', en: 'S', min: 168.75, max: 191.25 },
      { ar: 'جنوب غرب', en: 'SSW', min: 191.25, max: 213.75 },
      { ar: 'جنوب غرب', en: 'SW', min: 213.75, max: 236.25 },
      { ar: 'غرب جنوب', en: 'WSW', min: 236.25, max: 258.75 },
      { ar: 'غرب', en: 'W', min: 258.75, max: 281.25 },
      { ar: 'غرب شمال', en: 'WNW', min: 281.25, max: 303.75 },
      { ar: 'شمال غرب', en: 'NW', min: 303.75, max: 326.25 },
      { ar: 'شمال غرب', en: 'NNW', min: 326.25, max: 348.75 },
      { ar: 'شمال', en: 'N', min: 348.75, max: 360 }
    ];

    for (let direction of directions) {
      if (bearing >= direction.min && bearing < direction.max) {
        return direction;
      }
    }

    return directions[0]; // Default to North
  }

  /**
   * Format bearing to display string
   * @param {number} bearing - Bearing in degrees
   * @returns {string} - Formatted bearing
   */
  static formatBearing(bearing) {
    return `${Math.round(bearing)}°`;
  }

  /**
   * Convert degrees to radians
   * @param {number} degrees
   * @returns {number} radians
   */
  static toRadians(degrees) {
    return degrees * (Math.PI / 180);
  }

  /**
   * Convert radians to degrees
   * @param {number} radians
   * @returns {number} degrees
   */
  static toDegrees(radians) {
    return radians * (180 / Math.PI);
  }

  /**
   * Calculate the difference between two bearings
   * @param {number} bearing1 - First bearing
   * @param {number} bearing2 - Second bearing
   * @returns {number} - Difference in degrees (-180 to 180)
   */
  static bearingDifference(bearing1, bearing2) {
    let diff = bearing2 - bearing1;
    
    // Normalize to -180 to 180
    while (diff > 180) diff -= 360;
    while (diff < -180) diff += 360;
    
    return diff;
  }

  /**
   * Check if device is pointing towards Qibla (within tolerance)
   * @param {number} deviceBearing - Current device bearing
   * @param {number} qiblaBearing - Qibla bearing
   * @param {number} tolerance - Tolerance in degrees (default: 5)
   * @returns {boolean} - True if pointing towards Qibla
   */
  static isPointingToQibla(deviceBearing, qiblaBearing, tolerance = 5) {
    const diff = Math.abs(this.bearingDifference(deviceBearing, qiblaBearing));
    return diff <= tolerance;
  }
}