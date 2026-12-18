var SB_URL = "https://uxeyzovospebksosyfyx.supabase.co";
var SB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV4ZXl6b3Zvc3BlYmtzb3N5Znl4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc1OTI4ODYsImV4cCI6MjExMzE2ODg4Nn0.fDAtovohcXbhDawNoVynH-f9iBE5XQAur11yvRzmB0g";
var SB_EMAIL = "guru@jurnalsekolah.app";
/* DEBUG sementara: tampilkan error asli dari server */
(function(){
  var of=window.fetch,n=0;
  window.fetch=function(){
    var a=arguments,u=String((a[0]&&a[0].url)||a[0]);
    return of.apply(this,a).then(function(r){
      if(!r.ok&&n<3){
        n++;
        r.clone().text().then(function(t){
          alert("HTTP "+r.status+"\n"+u.replace(/^https?:\/\/[^\/]+/,"").slice(0,90)+"\n\n"+t.slice(0,400));
        });
      }
      return r;
    });
  };
})();
