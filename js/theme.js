/* Applies the saved theme before the page paints, so there is no flash. */
(function(){try{var t=localStorage.getItem("alia-theme");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}catch(e){}})();
