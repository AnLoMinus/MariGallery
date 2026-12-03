// Replace demo entries with artist-approved files and metadata. No original art is bundled.
const categories=[['acrylic','אקריל','Acrylic'],['talk','ציורים שמדברים','Paintings that speak'],['pop','פופ מעורב','Mixed pop'],['prints','מקור והדפסות','Originals & prints'],['kids','דמויות לילדים','Children’s characters'],['personal','הרכבת אישיות','Personal commissions'],['tattoo','קעקועים','Tattoo designs']];
const artworks=categories.map((c,i)=>({id:'demo-'+(i+1),category:c[0],he:'דוגמת תצוגה '+(i+1),en:'Display sample '+(i+1),image:'assets/sample-'+(i+1)+'.png',demo:true}));
