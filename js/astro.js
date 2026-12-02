/* 纯天文与物理计算：不访问 DOM，便于独立校验。 */
window.LIZZ_ASTRO = (() => {
  'use strict';
  const DEG = Math.PI / 180;
  const RAD = 180 / Math.PI;
  const normalize = (value, cycle = 360) => ((value % cycle) + cycle) % cycle;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const julianDate = date => date.getTime() / 86400000 + 2440587.5;

  function gmst(date) {
    const jd = julianDate(date);
    const t = (jd - 2451545) / 36525;
    return normalize(280.46061837 + 360.98564736629 * (jd - 2451545) + 0.000387933 * t * t - t * t * t / 38710000);
  }

  function precessJ2000(raHours, decDegrees, date) {
    const t = (julianDate(date) - 2451545) / 36525;
    const zeta = (2306.2181 * t + 0.30188 * t * t + 0.017998 * t * t * t) / 3600 * DEG;
    const z = (2306.2181 * t + 1.09468 * t * t + 0.018203 * t * t * t) / 3600 * DEG;
    const theta = (2004.3109 * t - 0.42665 * t * t - 0.041833 * t * t * t) / 3600 * DEG;
    const ra = raHours * 15 * DEG;
    const dec = decDegrees * DEG;
    const a = Math.cos(dec) * Math.sin(ra + zeta);
    const b = Math.cos(theta) * Math.cos(dec) * Math.cos(ra + zeta) - Math.sin(theta) * Math.sin(dec);
    const c = Math.sin(theta) * Math.cos(dec) * Math.cos(ra + zeta) + Math.cos(theta) * Math.sin(dec);
    return { ra: normalize((Math.atan2(a, b) + z) * RAD, 360) / 15, dec: Math.asin(clamp(c, -1, 1)) * RAD };
  }

  function equatorialToHorizontal(raHours, decDegrees, latitude, longitude, date, precess = true) {
    const coordinates = precess ? precessJ2000(raHours, decDegrees, date) : { ra: raHours, dec: decDegrees };
    const hourAngle = normalize(gmst(date) + longitude - coordinates.ra * 15 + 180) - 180;
    const h = hourAngle * DEG;
    const lat = latitude * DEG;
    const dec = coordinates.dec * DEG;
    const altitude = Math.asin(clamp(Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(h), -1, 1));
    const azimuth = Math.atan2(-Math.cos(dec) * Math.sin(h), Math.sin(dec) * Math.cos(lat) - Math.cos(dec) * Math.sin(lat) * Math.cos(h));
    return { altitude: altitude * RAD, azimuth: normalize(azimuth * RAD), hourAngle, lst: normalize(gmst(date) + longitude) };
  }

  function projectHorizontal(altitude, azimuth, width, height) {
    const radius = Math.min(width, height) * 0.43;
    const distance = (90 - altitude) / 90 * radius;
    return {
      x: width / 2 + distance * Math.sin(azimuth * DEG),
      y: height / 2 - distance * Math.cos(azimuth * DEG),
      radius
    };
  }

  function visibleStars(stars, latitude, longitude, date, minimumAltitude = 0) {
    return stars.filter(star => Number.isFinite(star.ra) && Number.isFinite(star.dec)).map(star => {
      const position = equatorialToHorizontal(star.ra, star.dec, latitude, longitude, date);
      return { star, ...position };
    }).filter(item => item.altitude >= minimumAltitude).sort((a, b) => a.star.magnitude - b.star.magnitude);
  }

  function directionName(azimuth, language = 'zh') {
    const zh = ['北', '东北偏北', '东北', '东北偏东', '东', '东南偏东', '东南', '东南偏南', '南', '西南偏南', '西南', '西南偏西', '西', '西北偏西', '西北', '西北偏北'];
    const en = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const index = Math.round(normalize(azimuth) / 22.5) % 16;
    return language === 'en' ? en[index] : zh[index];
  }

  const wienPeak = temperature => 2898000 / temperature;
  const dopplerWavelength = (rest, velocityKms) => rest * (1 + velocityKms / 299792.458);
  const parallaxDistance = parallaxMas => 1000 / parallaxMas;
  const mainSequenceLifetime = mass => 10 / Math.pow(mass, 2.5);
  const keplerPeriod = (semiMajorAxisAu, totalSolarMass) => Math.sqrt(Math.pow(semiMajorAxisAu, 3) / totalSolarMass);
  const absoluteMagnitude = (apparent, distancePc) => apparent - 5 * (Math.log10(distancePc) - 1);
  const distanceFromModulus = (apparent, absolute) => Math.pow(10, (apparent - absolute + 5) / 5);
  const lightGrasp = apertureMm => Math.pow(apertureMm / 7, 2);
  const dawesResolution = apertureMm => 138 / apertureMm;
  const npfShutter = (focalMm, aperture, pixelPitch) => (35 * aperture + 30 * pixelPitch) / focalMm;
  const npfShutterDeclination = (focalMm, aperture, pixelPitch, declinationDeg) => {
    const cosine = Math.cos(declinationDeg * Math.PI / 180);
    if (!(focalMm > 0) || !(cosine > 1e-6)) return null;
    return (16.856 * aperture + 0.0997 * focalMm + 13.713 * pixelPitch) / (focalMm * cosine);
  };

  return {
    normalize, clamp, julianDate, gmst, precessJ2000, equatorialToHorizontal,
    projectHorizontal, visibleStars, directionName, wienPeak, dopplerWavelength,
    parallaxDistance, mainSequenceLifetime, keplerPeriod, absoluteMagnitude,
    distanceFromModulus, lightGrasp, dawesResolution, npfShutter, npfShutterDeclination
  };
})();
