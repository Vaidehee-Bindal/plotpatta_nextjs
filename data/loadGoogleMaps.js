export const loadGoogleMapsScript = (apiKey, callback) => {
  if (window.google && window.google.maps) {
    if (callback) callback();
    return;
  }

  // Prevent multiple script loads
  if (document.getElementById("google-maps-script")) {
    return;
  }

  const script = document.createElement("script");
  script.id = "google-maps-script";
  script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
  script.async = true;
  script.defer = true;
  script.onload = () => {
    if (callback) callback();
  };

  document.body.appendChild(script);
};



