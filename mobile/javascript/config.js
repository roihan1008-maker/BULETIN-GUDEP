	var aliasConfig = {
appName : ["", "", ""],
totalPageCount : [],
largePageWidth : [],
largePageHeight : [],
normalPath : [],
largePath : [],
thumbPath : [],

ToolBarsSettings:[],
TitleBar:[],
appLogoIcon:["appLogoIcon"],
appLogoLinkURL:["appLogoLinkURL"],
bookTitle : [],
bookDescription : [],
ButtonsBar : [],
ShareButton : [],
ShareButtonVisible : ["socialShareButtonVisible"],
ThumbnailsButton : [],
ThumbnailsButtonVisible : ["enableThumbnail"],
ZoomButton : [],
ZoomButtonVisible : ["enableZoomIn"],
FlashDisplaySettings : [],
MainBgConfig : [],
bgBeginColor : ["bgBeginColor"],
bgEndColor : ["bgEndColor"],
bgMRotation : ["bgMRotation"],
backGroundImgURL : ["mainbgImgUrl","innerMainbgImgUrl"],
pageBackgroundColor : ["pageBackgroundColor"],
flipshortcutbutton : [],
BookMargins : [],
topMargin : [],
bottomMargin : [],
leftMargin : [],
rightMargin : [],
HTMLControlSettings : [],
linkconfig : [],
LinkDownColor : ["linkOverColor"],
LinkAlpha : ["linkOverColorAlpha"],
OpenWindow : ["linkOpenedWindow"],
searchColor : [],
searchAlpha : [],
SearchButtonVisible : ["searchButtonVisible"],

productName : [],
homePage : [],
enableAutoPlay : ["autoPlayAutoStart"],
autoPlayDuration : ["autoPlayDuration"],
autoPlayLoopCount : ["autoPlayLoopCount"],
BookMarkButtonVisible : [],
googleAnalyticsID : ["googleAnalyticsID"],
OriginPageIndex : [],	
HardPageEnable : ["isHardCover"],	
UIBaseURL : [],	
RightToLeft: ["isRightToLeft"],	

LeftShadowWidth : ["leftPageShadowWidth"],	
LeftShadowAlpha : ["pageShadowAlpha"],
RightShadowWidth : ["rightPageShadowWidth"],
RightShadowAlpha : ["pageShadowAlpha"],
ShortcutButtonHeight : [],	
ShortcutButtonWidth : [],
AutoPlayButtonVisible : ["enableAutoPlay"],	
DownloadButtonVisible : ["enableDownload"],	
DownloadURL : ["downloadURL"],
HomeButtonVisible :["homeButtonVisible"],
HomeURL:['btnHomeURL'],
BackgroundSoundURL:['bacgroundSoundURL'],
//TableOfContentButtonVisible:["BookMarkButtonVisible"],
PrintButtonVisible:["enablePrint"],
toolbarColor:["mainColor","barColor"],
loadingBackground:["mainColor","barColor"],
BackgroundSoundButtonVisible:["enableFlipSound"],
FlipSound:["enableFlipSound"],
MiniStyle:["userSmallMode"],
retainBookCenter:["moveFlipBookToCenter"],
totalPagesCaption:["totalPageNumberCaptionStr"],
pageNumberCaption:["pageIndexCaptionStrs"]
};
var aliasLanguage={
frmPrintbtn:["frmPrintCaption"],
frmPrintall : ["frmPrintPrintAll"],
frmPrintcurrent : ["frmPrintPrintCurrentPage"],
frmPrintRange : ["frmPrintPrintRange"],
frmPrintexample : ["frmPrintExampleCaption"],
btnLanguage:["btnSwicthLanguage"],
btnTableOfContent:["btnBookMark"]
}
;
	var bookConfig = {
	appName:'flippdf',
	totalPageCount : 0,
	largePageWidth : 1080,
	largePageHeight : 1440,
	normalPath : "files/page/",
	largePath : "files/large/",
	thumbPath : "files/thumb/",
	
	ToolBarsSettings:"",
	TitleBar:"",
	appLogoLinkURL:"",
	bookTitle:"FLIPBUILDER",
	bookDescription:"",
	ButtonsBar:"",
	ShareButton:"",
	
	ThumbnailsButton:"",
	ThumbnailsButtonVisible:"Show",
	ZoomButton:"",
	ZoomButtonVisible:"Yes",
	FlashDisplaySettings:"",
	MainBgConfig:"",
	bgBeginColor:"#cccccc",
	bgEndColor:"#eeeeee",
	bgMRotation:45,
	pageBackgroundColor:"#FFFFFF",
	flipshortcutbutton:"Show",
	BookMargins:"",
	topMargin:10,
	bottomMargin:10,
	leftMargin:10,
	rightMargin:10,
	HTMLControlSettings:"",
	linkconfig:"",
	LinkDownColor:"#808080",
	LinkAlpha:0.5,
	OpenWindow:"_Blank",

	BookMarkButtonVisible:'true',
	productName : 'Demo created by Flip PDF',
	homePage : 'http://www.flipbuilder.com/',
	isFlipPdf : "true",
	TableOfContentButtonVisible:"true",
	searchTextJS:'javascript/search_config.js',
	searchPositionJS:undefined
};
	
	
	;bookConfig.BookTemplateName="metro";bookConfig.loadingCaptionFontSize="20";bookConfig.loadingCaptionColor="#DDDDDD";bookConfig.loadingBackground="#323232";bookConfig.loadingPictureHeight="150";bookConfig.showLoadingGif="Yes";bookConfig.loadingDisplayTime="0";bookConfig.appLogoIcon="../files/mobile-ext/appLogoIcon.png";bookConfig.appLogoOpenWindow="Blank";bookConfig.logoHeight="40";bookConfig.logoPadding="0";bookConfig.logoTop="0";bookConfig.toolbarColor="#000000";bookConfig.iconColor="#ECF5FB";bookConfig.pageNumColor="#000000";bookConfig.iconFontColor="#C6C6C6";bookConfig.toolbarAlwaysShow="No";bookConfig.ToolBarVisible="Yes";bookConfig.formFontColor="#FFFFFF";bookConfig.formBackgroundColor="#27181A";bookConfig.ToolBarAlpha="1";bookConfig.CurlingPageCorner="Yes";bookConfig.showBookInstructionOnStart="false";bookConfig.InstructionsButtonVisible="Show";bookConfig.showInstructionOnStart="No";bookConfig.showGotoButtonsAtFirst="No";bookConfig.QRCode="Hide";bookConfig.HomeButtonVisible="Hide";bookConfig.HomeURL="%first page%";bookConfig.aboutButtonVisible="Hide";bookConfig.enablePageBack="Show";bookConfig.ShareButtonVisible="Show";shareObj = [];bookConfig.addCurrentPage="No";bookConfig.EmailButtonVisible="Show";bookConfig.btnShareWithEmailBody="{link}";bookConfig.ThumbnailsButtonVisible="Show";bookConfig.thumbnailColor="#333333";bookConfig.thumbnailAlpha="70";bookConfig.ThumbnailSize="small";bookConfig.BookMarkButtonVisible="Hide";bookConfig.TableOfContentButtonVisible="Show";bookConfig.isHideTabelOfContentNodes="yes";bookConfig.SearchButtonVisible="Show";bookConfig.leastSearchChar="3";bookConfig.searchKeywordFontColor="#FFB000";bookConfig.searchHightlightColor="#ffff00";bookConfig.SelectTextButtonVisible="Show";bookConfig.PrintButtonVisible="Hide";bookConfig.BackgroundSoundButtonVisible="Show";bookConfig.FlipSound="Yes";bookConfig.BackgroundSoundLoop="-1";bookConfig.bgSoundVol="50";bookConfig.AutoPlayButtonVisible="Show";bookConfig.autoPlayAutoStart="No";bookConfig.autoPlayDuration="9";bookConfig.autoPlayLoopCount="1";bookConfig.ZoomButtonVisible="Show";bookConfig.maxZoomWidth="1400";bookConfig.defaultZoomWidth="1000";bookConfig.mouseWheelFlip="Yes";bookConfig.ZoomMapVisible="Hide";bookConfig.DownloadButtonVisible="Hide";bookConfig.PhoneButtonVisible="Hide";bookConfig.AnnotationButtonVisible="Hide";bookConfig.FullscreenButtonVisible="Show";bookConfig.MagnifierButtonVisible="Hide";bookConfig.bgBeginColor="#E2E2E2";bookConfig.bgEndColor="#E2E2E2";bookConfig.bgMRotation="90";bookConfig.backGroundImgURL="../files/mobile-ext/backGroundImgURL.jpg";bookConfig.backgroundPosition="stretch";bookConfig.backgroundOpacity="100";bookConfig.backgroundScene="None";bookConfig.LeftShadowWidth="90";bookConfig.LeftShadowAlpha="0.6";bookConfig.RightShadowWidth="55";bookConfig.RightShadowAlpha="0.6";bookConfig.ShowTopLeftShadow="Yes";bookConfig.pageHighlightType="magazine";bookConfig.HardPageEnable="No";bookConfig.hardCoverBorderWidth="8";bookConfig.borderColor="#572F0D";bookConfig.outerCoverBorder="Yes";bookConfig.cornerRound="8";bookConfig.leftMarginOnMobile="0";bookConfig.topMarginOnMobile="0";bookConfig.rightMarginOnMobile="0";bookConfig.bottomMarginOnMobile="0";bookConfig.pageBackgroundColor="#E8E8E8";bookConfig.flipshortcutbutton="Show";bookConfig.phoneFlipShortcutButton="Hide";bookConfig.BindingType="side";bookConfig.RightToLeft="No";bookConfig.FlipDirection="0";bookConfig.flippingTime="0.6";bookConfig.retainBookCenter="Yes";bookConfig.FlipStyle="Flip";bookConfig.autoDoublePage="Yes";bookConfig.isTheBookOpen="No";bookConfig.DoubleSinglePageButtonVisible="hide";bookConfig.thicknessWidthType="Thinner";bookConfig.thicknessColor="#ffffff";bookConfig.SingleModeBanFlipToLastPage="No";bookConfig.showThicknessOnMobile="No";bookConfig.isSingleBookFullWindowOnMobile="no";bookConfig.isStopMouseMenu="yes";bookConfig.restorePageVisible="No";bookConfig.topMargin="10";bookConfig.bottomMargin="10";bookConfig.leftMargin="10";bookConfig.rightMargin="10";bookConfig.hideMiniFullscreen="no";bookConfig.maxWidthToSmallMode="400";bookConfig.maxHeightToSmallMode="300";bookConfig.leftRightPnlShowOption="None";bookConfig.highDefinitionConversion="yes";bookConfig.LargeLogoPosition="top-left";bookConfig.LargeLogoTarget="Blank";bookConfig.isFixLogoSize="No";bookConfig.logoFixWidth="0";bookConfig.logoFixHeight="0";bookConfig.SupportOperatePageZoom="Yes";bookConfig.showHelpContentAtFirst="No";bookConfig.updateURLForPage="No";bookConfig.passwordTips="Please contact the <a href=mailto:author@sample.com><u>author</u></a> to access the web";bookConfig.OnlyOpenInIframe="No";bookConfig.OnlyOpenInIframeInfo="No reading rights";bookConfig.OpenWindow="Blank";bookConfig.showLinkHint="No";bookConfig.MidBgColor="#587499";bookConfig.useTheAliCloudChart ="no";bookConfig.totalPageCount=22;bookConfig.largePageWidth=1800;bookConfig.largePageHeight=2545;;bookConfig.securityType="1";bookConfig.CreatedTime ="260208162807";bookConfig.bookTitle="BULETIN - 1";bookConfig.bookmarkCR="6bc8da333cca042ca108fbba386ee6efab524bec";bookConfig.productName="Flip PDF Professional";bookConfig.homePage="http://www.flipbuilder.com";bookConfig.searchPositionJS="javascript/text_position[1].js";bookConfig.searchTextJS="javascript/search_config.js";bookConfig.normalPath="../files/mobile/";bookConfig.largePath="../files/mobile/";bookConfig.thumbPath="../files/thumb/";bookConfig.userListPath="../files/extfiles/users.js";var language = [];;function orgt(s){ return binl2hex(core_hx(str2binl(s), s.length * chrsz));};; var pageEditor = {"setting":{"annoPlaying":"true","shoppingCartHTML":"false","shoppingCartOptinon":{"type":"PayPal","paypal":"","method":"POST","sandbox":"false","address":"","theme":"","body":"Hi xxx     I'm going to buy below product(s):      ${shopping}  Full Name","showPrice":"true","showTime":"true"}}, "pageAnnos":[[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[{"annotype":"com.mobiano.flipbook.pageeditor::TAnnoPlugIn","annoId":"202681612328030","alpha":"1","location":{"tannoName":"sound1","x":"0.37285858246556935","y":"0.6830601092896176","width":"0.23186093382599934","height":"0.051990795259295994","rotation":"0","reflection":"false","reflectionType":"0","reflectionAlpha":"0","pageWidth":"595.4","pageHeight":"841.8"},"hint":{"hintShapeColor":"0","hintShapeColor2":"8388736","hintShapeAlpha":"1","hintW":"0","hintH":"0","hintAuto":"true","hintShapeType":"2","text":""},"shadow":{"hasDropShadow":"false","shadowDistance":"4","shadowAngle":"270","shadowColor":"0","shadowAlpha":"0.6","shadowBlurX":"4","shadowBlurY":"4"},"cpName":"StandardAudioPlayer05","className":"StandardAudioPlayer05","H5Replay":"false","H5PlaybackNumber":"1","componentData":{"playEvt":"none","stopEvt":"EVT_PageOffView","songs":{"song":{"url":"./files/pageConfig/Satu Barisan, Satu Irama.mp3"}}}},{"annotype":"com.mobiano.flipbook.pageeditor.TAnnoLink","annoId":"202681612322409","alpha":"1","overColor":"8388736","downColor":"8388736","outColor":"11184810","overAlpha":"0.2","downAlpha":"0.2","outAlpha":"0","pageViewedBool":"true","ellipseH":"0","ellipseW":"0","location":{"tannoName":"link1","x":"0.02183406113537118","y":"0.3967688287004039","width":"0.950621430970776","height":"0.26591827037301025","rotation":"0","reflection":"false","reflectionType":"0","reflectionAlpha":"0","pageWidth":"595.4","pageHeight":"841.8"},"hint":{"hintShapeColor":"0","hintShapeColor2":"8388736","hintShapeAlpha":"1","hintW":"0","hintH":"0","hintAuto":"true","hintShapeType":"2","text":""},"shadow":{"hasDropShadow":"false","shadowDistance":"4","shadowAngle":"270","shadowColor":"0","shadowAlpha":"0.6","shadowBlurX":"4","shadowBlurY":"4"},"highlightsBool":"false","linkStatus":"1","mouseOver":"false","borderColor":"16737792","action":{"triggerEventType":"mouseDown","actionType":"com.mobiano.flipbook.pageeditor.TAnnoActionQuiz","swfURL":"./files/pageConfig/quiz.swf","guizTxt":"","guizEndTxt":"","guizURL":"","score":"","quiz":[{"title":"Siapa bapak pramuka dunia?","media":"./files/pageConfig/GUDEP SMANSA GU.png","rightTxt":"Mannntap","wrongTxt":"Coba Lagi","answer1":{"value":"a. Baden Powell","dataRight":"true"},"answer2":{"value":"b. WR. Supratman","dataRight":"false"},"answer3":{"value":"c. Ki Hadjar Dewantara","dataRight":"false"},"answer4":{"value":"d. Jendral Sudirman","dataRight":"false"}},{"title":"Pramuka dunia dibentuk pada tanggal?","media":"./files/pageConfig/GUDEP SMANSA GU_1.png","rightTxt":"Hebat","wrongTxt":"Coba Lagi","answer1":{"value":"a. 25 Juli 1905","dataRight":"false"},"answer2":{"value":"b. 25 Juli 1906","dataRight":"false"},"answer3":{"value":"c. 25 Juli 1907","dataRight":"true"},"answer4":{"value":"d. 25 Juli 1908","dataRight":"false"}},{"title":"Siapa penemu sandi semaphore?","media":"./files/pageConfig/GUDEP SMANSA GU_2.png","rightTxt":"Luar Biasa, Betul Sekali","wrongTxt":"Jangan Menyerah, Coba Lagi","answer1":{"value":"a. Baden Powell","dataRight":"false"},"answer2":{"value":"b. Samuel F.B. Morse","dataRight":"false"},"answer3":{"value":"c. Claude Chappe","dataRight":"true"},"answer4":{"value":"d. Azis Saleh","dataRight":"false"}},{"title":"Siapa bapak pramuka Indonesia?","media":"./files/pageConfig/GUDEP SMANSA GU_3.png","rightTxt":"You're right.","wrongTxt":"Sorry, your answer is wrong.","answer1":{"value":"a. Sri Sultan Hamengkubuwono IX","dataRight":"true"},"answer2":{"value":"b. Jendral Sudirman","dataRight":"false"},"answer3":{"value":"c. Ki Hadjar Dewantara","dataRight":"false"},"answer4":{"value":"d. Muhammad Hatta","dataRight":"false"}},{"title":"Siapa pencipta lagu Hymne Pramuka?","media":"./files/pageConfig/GUDEP SMANSA GU_4.png","rightTxt":"Manntap Lagi","wrongTxt":"Coba Lagi","answer1":{"value":"a. WR. Supratman","dataRight":"false"},"answer2":{"value":"b. Kusbini","dataRight":"false"},"answer3":{"value":"c. Ismail Marzuki","dataRight":"false"},"answer4":{"value":"d. H. Mutahar","dataRight":"true"}},{"title":"Arti dari kata \"Tri Satya\" adalah...","media":"./files/pageConfig/GUDEP SMANSA GU_5.png","rightTxt":"Tepat Sekali","wrongTxt":"Coba Lagi","answer1":{"value":"a. Setia","dataRight":"false"},"answer2":{"value":"b. Sikap","dataRight":"false"},"answer3":{"value":"c. Tiga janji","dataRight":"true"},"answer4":{"value":"d. Loyalitas","dataRight":"false"}},{"title":"Siapa penemu sandi morse?","media":"./files/pageConfig/GUDEP SMANSA GU_6.png","rightTxt":"Hebat Sekali","wrongTxt":"Coba Lagi","answer1":{"value":"a. Baden Powell","dataRight":"false"},"answer2":{"value":"b. Samuel F.B. Morse","dataRight":"true"},"answer3":{"value":"c. Claude Chappe","dataRight":"false"},"answer4":{"value":"d. Azis Saleh","dataRight":"false"}},{"title":"Siapa anggota Panitia Pembentukan Gerakan Pramuka (PPGP) di Indonesia selain Sri Sultan HB IX, Prijono, dan Achadi?","media":"./files/pageConfig/GUDEP SMANSA GU_7.png","rightTxt":"Betul Sekali","wrongTxt":"Di Coba Lagi","answer1":{"value":"a. Azis Saleh","dataRight":"true"},"answer2":{"value":"b. Subandrio","dataRight":"false"},"answer3":{"value":"c. Caherul Saleh","dataRight":"false"},"answer4":{"value":"d. J. Leimena","dataRight":"false"}},{"title":"Siapakah yang menciptakan lambang Gerakan Pramuka?","media":"./files/pageConfig/GUDEP SMANSA GU_8.png","rightTxt":"Tepat Sekali","wrongTxt":"Lanjut di Coba Lagi","answer1":{"value":"a. KH.agus salim","dataRight":"false"},"answer2":{"value":"b. Sunarjo atmodipuro","dataRight":"true"},"answer3":{"value":"c. Husein mutahar","dataRight":"false"},"answer4":{"value":"d. Boden powel","dataRight":"false"}},{"title":"Siapakah sahabat dekat boden powell?","media":"./files/pageConfig/GUDEP SMANSA GU_9.png","rightTxt":"Super Sekali","wrongTxt":"Jangan Berhenti, Coba Lagi","answer1":{"value":"a.  Clair soames","dataRight":"false"},"answer2":{"value":"b.  Warrington","dataRight":"false"},"answer3":{"value":"c. Kenneth mc laren","dataRight":"true"},"answer4":{"value":"d. Henrieta grace smyth","dataRight":"false"}},{"title":"Istilah penegak ditandai dengan adanya peristiwa ?","media":"./files/pageConfig/GUDEP SMANSA GU_10.png","rightTxt":"Hebat","wrongTxt":"Lanhjut  dicoba lagi","answer1":{"value":"a. Kebangkitan nasional","dataRight":"false"},"answer2":{"value":"b. Sumpah pemuda","dataRight":"false"},"answer3":{"value":"c. Agresi Militer","dataRight":"false"},"answer4":{"value":"d. Proklamasi kemerdekaan RI","dataRight":"true"}},{"title":"Sebutkan urutan tigkatan penegak ?","media":"./files/pageConfig/GUDEP SMANSA GU_11.png","rightTxt":"Betul Sekali","wrongTxt":"Ulangi Lagi Ya","answer1":{"value":"a. Mula, bantu, terap.","dataRight":"false"},"answer2":{"value":"b. Bantara, pandega.","dataRight":"false"},"answer3":{"value":"c. Bantara, laksana","dataRight":"true"},"answer4":{"value":"d. Bantara, laksana dan pandega","dataRight":"false"}},{"title":"Apa arti semboyan ing ngarso sung tulodo, ing madya mangun karso ?","media":"./files/pageConfig/GUDEP SMANSA GU_12.png","rightTxt":"Super Sekali","wrongTxt":"Maju Terus , Silakan Di Coba Lagi","answer1":{"value":"a.  Didepan memberi dorongan, di belakang memberi contoh","dataRight":"false"},"answer2":{"value":"b. Didepan memberi contoh, ditengah membangun kerja sama, dibelakang memberi dorongan","dataRight":"true"},"answer3":{"value":"c. Didepan meberi dorongan, dibelakang memberi teladan","dataRight":"false"},"answer4":{"value":"d. Berjalan kedepan sebagai teladan, berjalan kebelakang memberi dorongan","dataRight":"false"}},{"title":"Pada tanggal berapakah penemuan morse pertama kali di uji coba dan mengundang para pembesar pemerintahan ?","media":"./files/pageConfig/GUDEP SMANSA GU_13.png","rightTxt":"Luar Biasa Kakak Hebat Sekali","wrongTxt":"Maju Terus Pantang Mundung Mundur, silakan di Coba Lagi","answer1":{"value":"a. 20 mei 1945","dataRight":"false"},"answer2":{"value":"b. 24 mei 1844","dataRight":"true"},"answer3":{"value":"c. 23 mei 1846","dataRight":"false"},"answer4":{"value":"d. 21 mei 1946","dataRight":"false"}},{"title":"Pada tanggal berapakan lambang tunas kelapa di sahkan ?","media":"./files/pageConfig/GUDEP SMANSA GU_14.png","rightTxt":"Benar Sekali Kakak","wrongTxt":"Jangan Mundur, di Coba Lagi kakak","answer1":{"value":"a. 28 januari 1969","dataRight":"false"},"answer2":{"value":"b. 29 januari 1970","dataRight":"false"},"answer3":{"value":"c. 30 januari 1971","dataRight":"false"},"answer4":{"value":"d. 31 januari 1972","dataRight":"true"}},{"title":"Sesuai dengan lampiran I Kepres RI nomer 448 tahun 1961 ketabahan kesetian dan ketekunan dilambang kan dengan warna?","media":"./files/pageConfig/GUDEP SMANSA GU_15.png","rightTxt":"Jempol Untuk Kakak, Mantap Betul","wrongTxt":"Sedikit lagi kakak hampir saja benar, coba lagi kakak","answer1":{"value":"a. Biru tua","dataRight":"true"},"answer2":{"value":"b. Hijau","dataRight":"false"},"answer3":{"value":"c. Merah muda","dataRight":"false"},"answer4":{"value":"d. Merah","dataRight":"false"}},{"title":"Para tokoh dan pimpinan yang mewakili organisasi kepanduan yang terdapat di Indonesia pada tanggal 9 Maret 1961 di Istana Negara. Peristiwa ini kemudian disebut?","media":"./files/pageConfig/GUDEP SMANSA GU_16.png","rightTxt":"Uhmmm, Betul sekali","wrongTxt":"Ayo Coba Lagi, Pantang Menyerah","answer1":{"value":"a. Hari lahirnya pramuka indonesia","dataRight":"false"},"answer2":{"value":"b. Hari tunas gerakan pramuka","dataRight":"true"},"answer3":{"value":"c. Hari pramuka penegak","dataRight":"false"},"answer4":{"value":"d. Hari pramuka penggalang","dataRight":"false"}},{"title":"Berapa panjang dan tempo untuk gerakan langkah tegap pada latihan PBB?","media":"./files/pageConfig/GUDEP SMANSA GU_17.png","rightTxt":"Super Sekali, Tidak Salah Lagi","wrongTxt":"Jangan Menyerah Lanjut Coba Lagi","answer1":{"value":"a. 30 cm 100 tempo tiap menit","dataRight":"false"},"answer2":{"value":"b. 50 cm 100 tempo tiap 2 menit","dataRight":"false"},"answer3":{"value":"c. 60 cm 120 tempo tiap 2 menit","dataRight":"false"},"answer4":{"value":"d. 65 cm 120 tempo tiap menit","dataRight":"true"}},{"title":"Permukaan kompas di mana tertera angka dan huruf seperti pada permukaan jam disebut?","media":"./files/pageConfig/GUDEP SMANSA GU_18.png","rightTxt":"Tepat Sekali, Kakak Luar Biasa","wrongTxt":"Laaaaanjut teros, Coba Lagi tak ada kata menyerah","answer1":{"value":"a. Dial","dataRight":"true"},"answer2":{"value":"b. Left","dataRight":"false"},"answer3":{"value":"c. Right","dataRight":"false"},"answer4":{"value":"d. Down","dataRight":"false"}},{"title":"Peta yang menggambarkan keadaan suatu daerah dengan range atau sudut pandang tertentu?","media":"./files/pageConfig/GUDEP SMANSA GU_19.png","rightTxt":"Hebat Sekali kakak","wrongTxt":"Jangan Muda Menyerah, Coba Lagi","answer1":{"value":"a. Pegunungan","dataRight":"false"},"answer2":{"value":"b. Panorama","dataRight":"true"},"answer3":{"value":"c. Pemandangan","dataRight":"false"},"answer4":{"value":"d. Pepohonan","dataRight":"false"}},{"title":"Peta yang menggambarkan keadaan perjalanan yang telah dilakukan dari suatu tempat ke tempat lainnya disebut peta?","media":"./files/pageConfig/GUDEP SMANSA GU_20.png","rightTxt":"Wui, Manntap Jiwa Tepat Sekali Kakak","wrongTxt":"Terjar Terus Pantang Mundur, Coba Lagi","answer1":{"value":"a.  Lapangan","dataRight":"true"},"answer2":{"value":"b. Perjalanan","dataRight":"false"},"answer3":{"value":"c. Persawahan","dataRight":"false"},"answer4":{"value":"d. Hutan","dataRight":"false"}},{"title":"Sistem panggilan Kakak- Adik,  telah diatur dengan Dasar dari SK Kwarnas no ?","media":"./files/pageConfig/GUDEP SMANSA GU_21.png","rightTxt":"Waoooh Super Sekali","wrongTxt":"Jangan Mudah Menyerah, Ayo Coba Lagi kakak, Pasti Bisa","answer1":{"value":"a. 133 tahun 1990","dataRight":"false"},"answer2":{"value":"b. 130 tahun 1988","dataRight":"false"},"answer3":{"value":"c. 133 tahun 1999","dataRight":"false"},"answer4":{"value":"d. 137 tahun 1987","dataRight":"true"}},{"title":"Suatu kesatuan organic dalam Gerakan Pramuka yang merupakan wadah untuk menghimpun anggota Gerakan Pramuka sebagai peserta didik dan pembina Pramuka, serta berfungsi sebagai pangkalan keanggotaan peserta didik disebut?","media":"./files/pageConfig/GUDEP SMANSA GU_22.png","rightTxt":"Hebat Sekali Kakak...eeeee,","wrongTxt":"Terus Semangat, Pantang Mundur, Coba Lagi pasti Bisa","answer1":{"value":"a. Ambalan","dataRight":"true"},"answer2":{"value":"b. Gudep","dataRight":"false"},"answer3":{"value":"c. Pendobrak","dataRight":"false"},"answer4":{"value":"d. Pandega","dataRight":"false"}},{"title":"Satu-satunya tokoh Gerakan Pramuka Indonesia yang pernah dipercaya memimpin Komite Kepanduan Asia-Pasifik adalah?","media":"./files/pageConfig/GUDEP SMANSA GU_23.png","rightTxt":"Kakak Hebat Sekali lae, Jempol tak terhingga untuk Kakak","wrongTxt":"Terjang Terus, Jangan Ada Kata Menyerah, Kakak Pasti Bisa Ayo Coba Lagi.","answer1":{"value":"a. Letjen. Himawan Sutanto","dataRight":"false"},"answer2":{"value":"b. Letjen Mashudi","dataRight":"false"},"answer3":{"value":"c. Letjen Sarbini","dataRight":"false"},"answer4":{"value":"d. Azis saleh","dataRight":"true"}},{"title":"Berapa ukuran bendera gugus depan?","media":"./files/pageConfig/GUDEP SMANSA GU_24.png","rightTxt":"Tepat Sekali Kakak, Luar Biasa 3 Kali Tepuk Pramuka","wrongTxt":"Jangan Menyerah Kakak, Coba Terus, Pasti Bisa","answer1":{"value":"a. 145 x 90 cm","dataRight":"true"},"answer2":{"value":"b. 140 x 95 cm","dataRight":"false"},"answer3":{"value":"c. 125 x 85 cm","dataRight":"false"},"answer4":{"value":"d. 135 x 90 cm","dataRight":"false"}},{"title":"Gambaran yang mendasari suatu kegiatan yang dikemas dengan bersumber pada sejarah perjuangan dan budaya bangsa adalah ?","media":"./files/pageConfig/GUDEP SMANSA GU_25.png","rightTxt":"Betul sekali Kakak, 100 buat kakak","wrongTxt":"Coba Lagi, Jangan Muda Menyerah, Asa terus Kakak Pasti Bisa","answer1":{"value":"a. Semboyan","dataRight":"false"},"answer2":{"value":"b. Sejarah","dataRight":"false"},"answer3":{"value":"c. Kiasan dasar","dataRight":"true"},"answer4":{"value":"d. Patokan","dataRight":"false"}},{"title":"Simpul yang bergunanya untuk menyambung seuatas tali yang sama besar ?","media":"./files/pageConfig/GUDEP SMANSA GU_26.png","rightTxt":"You're right.","wrongTxt":"Sorry, your answer is wrong.","answer1":{"value":"a. Simpul hidup","dataRight":"false"},"answer2":{"value":"b. Simpul tambat","dataRight":"false"},"answer3":{"value":"c. Simpul tangan","dataRight":"false"},"answer4":{"value":"d. Simpul anyam berganda","dataRight":"true"}},{"title":"Pada suatu acara perkemahan seorang anggota pramuka menemukan seekor binatang yaitu kambing, yang ternyata kepunyaan warga sekitar dan bermaksud untuk mengembalikan pada pemiliknya. Sehingga anggota pramuka tersebut mengikat leher kambing itu agar tidak sampai tercekik maka anggota pramuka itu memakai simpul tali ?","media":"./files/pageConfig/GUDEP SMANSA GU_27.png","rightTxt":"Mantap Lagi, cerdas sekali kakak, ayo tepuk pramuka 3 x","wrongTxt":"Ayo Semangat, Jangan Kendur Gasss Terus Coba Lagi","answer1":{"value":"a. Simpul tambat","dataRight":"false"},"answer2":{"value":"b. Simpul tiang","dataRight":"true"},"answer3":{"value":"c. Simpul anyam berganda","dataRight":"false"},"answer4":{"value":"d. Simpul hidup","dataRight":"false"}},{"title":"Simpul yang digunakan untuk mengangkat atau menurunkan benda ?","media":"./files/pageConfig/GUDEP SMANSA GU_28.png","rightTxt":"Huhuiiii... Benar Lagi Bela,","wrongTxt":"Lanjutkan, Coba Lagi jangan Putus Asa Kakak Terus Semangat","answer1":{"value":"a. Simpul kursi","dataRight":"true"},"answer2":{"value":"b. Simpul tambat","dataRight":"false"},"answer3":{"value":"c. Simpul hidup","dataRight":"false"},"answer4":{"value":"d. Simpul hidup","dataRight":"false"}},{"title":"Pembantu Pembina Penegak sekurang-kurangnya berusia?","media":"./files/pageConfig/GUDEP SMANSA GU_29.png","rightTxt":"You're right.","wrongTxt":"Sorry, your answer is wrong.","answer1":{"value":"a. 21 th","dataRight":"false"},"answer2":{"value":"b. 22 th","dataRight":"false"},"answer3":{"value":"c. 23 th","dataRight":"true"},"answer4":{"value":"d. 18 th","dataRight":"false"}},{"title":"Gugus depan harus melapor dan daftar ulang kepada kwarcab melalui kwaran berapa tahun sekali?","media":"./files/pageConfig/GUDEP SMANSA GU_30.png","rightTxt":"Habis Kata-kata, Kakak Hebat Sekali Tepuk Pramuka 10 x","wrongTxt":"Jangan Lekas Menyerah, Ayo Coba Lagi","answer1":{"value":"a. 1 tahun sekali","dataRight":"true"},"answer2":{"value":"b. 2 tahun sekali","dataRight":"false"},"answer3":{"value":"c. 3 tahun sekali","dataRight":"false"},"answer4":{"value":"d. 4 tahun sekali","dataRight":"false"}},{"title":"Pada tanggal berapakah Baden Powel mengunjugi Batavia?","media":"./files/pageConfig/GUDEP SMANSA GU_31.png","rightTxt":"benar-benar cerdas kakak, luar biasa 100 buat kakak","wrongTxt":"coba terus, jangan berhenti bukan untuk mencitaiku..","answer1":{"value":"a. 7 desember 1966","dataRight":"false"},"answer2":{"value":"b. 6 desember 1965","dataRight":"false"},"answer3":{"value":"c. 3 desember 1964","dataRight":"true"},"answer4":{"value":"d. Semua salah","dataRight":"false"}},{"title":"Siapakah Bapak Pramuka Dunia?","media":"./files/pageConfig/GUDEP SMANSA GU_32.png","rightTxt":"You're right.","wrongTxt":"Sorry, your answer is wrong.","answer1":{"value":"a. Robert Stephenson Smyth Baden-Powell","dataRight":"true"},"answer2":{"value":"b. Thomas Edison","dataRight":"false"},"answer3":{"value":"c. W.D. Boyce","dataRight":"false"},"answer4":{"value":"d. Lord Macaulay","dataRight":"false"}},{"title":"Siapakah pendiri Gerakan Kepanduan di Indonesia?","media":"./files/pageConfig/GUDEP SMANSA GU_33.png","rightTxt":"Habis Kata-kata, Joss Buat Kakak Luar Biasa","wrongTxt":"Coba Lagi, Jangan Muda Patah Semangat","answer1":{"value":"a. Soekarno","dataRight":"false"},"answer2":{"value":"b. H. Agus Salim","dataRight":"false"},"answer3":{"value":"c. Sri Sultan Hamengkubuwono IX","dataRight":"true"},"answer4":{"value":"d. Ki Hadjar Dewantara","dataRight":"false"}},{"title":"Semboyan Pramuka Indonesia adalah...","media":"./files/pageConfig/GUDEP SMANSA GU_34.png","rightTxt":"You're right.","wrongTxt":"Sorry, your answer is wrong.","answer1":{"value":"a. Cinta Alam dan Kasih Sayang Sesama","dataRight":"false"},"answer2":{"value":"b. Satyaku Kudarmakan, Darmaku Kubaktikan","dataRight":"true"},"answer3":{"value":"c. Tertib dan Taat","dataRight":"false"},"answer4":{"value":"d. Setia dan Siap","dataRight":"false"}}]}},{"annotype":"com.mobiano.flipbook.pageeditor::TAnnoText","annoId":"202681612324494","alpha":"1","location":{"tannoName":"text1","x":"0.13436345314074571","y":"0.5143739605607033","width":"0.7689788377561304","height":"0.059396531242575434","rotation":"0","reflection":"false","reflectionType":"0","reflectionAlpha":"0","pageWidth":"595.4","pageHeight":"841.8"},"hint":{"hintShapeColor":"0","hintShapeColor2":"8388736","hintShapeAlpha":"1","hintW":"0","hintH":"0","hintAuto":"true","hintShapeType":"2","text":""},"shadow":{"hasDropShadow":"false","shadowDistance":"4","shadowAngle":"270","shadowColor":"0","shadowAlpha":"0.6","shadowBlurX":"4","shadowBlurY":"4"},"highlightsBool":"false","selectable":"false","auto":"true","textStr":"<TEXTFORMAT LEADING=\"5\"><P ALIGN=\"CENTER\"><FONT FACE=\"Tahoma,Arial,Verdana\" SIZE=\"33\" COLOR=\"#000000\" LETTERSPACING=\"0\" KERNING=\"0\"><B> SILAKAN KLIK </B></FONT></P></TEXTFORMAT>","lineHeightRation":"0.045696999999999995","formats":{"defaultFormat":{"htmlText":"<TEXTFORMAT LEADING=\"5\"><P ALIGN=\"CENTER\"><FONT FACE=\"Tahoma,Arial,Verdana\" SIZE=\"33\" COLOR=\"#000000\" LETTERSPACING=\"0\" KERNING=\"0\"><B> SILAKAN KLIK </B></FONT></P></TEXTFORMAT>","pageH":"841.8","pageW":"595.4"}},"background":{"alpha":"0.7","fillBg":"false","color":"16777215"}},{"annotype":"com.mobiano.flipbook.pageeditor::TAnnoText","annoId":"202681612327434","alpha":"1","location":{"tannoName":"text3","x":"0.018474974806852538","y":"0.6783083867902114","width":"0.28426268055089016","height":"0.09978617248752673","rotation":"0","reflection":"false","reflectionType":"0","reflectionAlpha":"0","pageWidth":"595.4","pageHeight":"841.8"},"hint":{"hintShapeColor":"0","hintShapeColor2":"8388736","hintShapeAlpha":"1","hintW":"0","hintH":"0","hintAuto":"true","hintShapeType":"2","text":""},"shadow":{"hasDropShadow":"false","shadowDistance":"4","shadowAngle":"270","shadowColor":"0","shadowAlpha":"0.6","shadowBlurX":"4","shadowBlurY":"4"},"highlightsBool":"false","selectable":"false","auto":"true","textStr":"<TEXTFORMAT LEADING=\"5\"><P ALIGN=\"CENTER\"><FONT FACE=\"Tahoma,Arial,Verdana\" SIZE=\"19\" COLOR=\"#000000\" LETTERSPACING=\"0\" KERNING=\"0\"><B>Mengisi Quiz Sambil </B></FONT></P></TEXTFORMAT><TEXTFORMAT LEADING=\"5\"><P ALIGN=\"CENTER\"><FONT FACE=\"Tahoma,Arial,Verdana\" SIZE=\"19\" COLOR=\"#000000\" LETTERSPACING=\"0\" KERNING=\"0\"><B>Dengarkan Musik </B></FONT></P></TEXTFORMAT>","lineHeightRation":"0.045696999999999995","formats":{"defaultFormat":{"htmlText":"<TEXTFORMAT LEADING=\"5\"><P ALIGN=\"CENTER\"><FONT FACE=\"Tahoma,Arial,Verdana\" SIZE=\"19\" COLOR=\"#000000\" LETTERSPACING=\"0\" KERNING=\"0\"><B>Mengisi Quiz Sambil </B></FONT></P></TEXTFORMAT><TEXTFORMAT LEADING=\"5\"><P ALIGN=\"CENTER\"><FONT FACE=\"Tahoma,Arial,Verdana\" SIZE=\"19\" COLOR=\"#000000\" LETTERSPACING=\"0\" KERNING=\"0\"><B>Dengarkan Musik </B></FONT></P></TEXTFORMAT>","pageH":"841.8","pageW":"595.4"}},"background":{"alpha":"0.7","fillBg":"false","color":"16777215"}}],[{"annotype":"com.mobiano.flipbook.pageeditor.TAnnoMovie","annoId":"202681612327780","alpha":"1","prompt":"","promptTime":"","moviePlayTriggerEvt":"none","movieStopTriggerEvt":"EVT_PageOffView","replayWhenPlayEventTrigger":"0","location":{"tannoName":"movie1","x":"0.04030903594222371","y":"0.26253266809218345","width":"0.9237487403426269","height":"0.41458778807317653","rotation":"0","reflection":"false","reflectionType":"0","reflectionAlpha":"0","pageWidth":"595.4","pageHeight":"841.8"},"hint":{"hintShapeColor":"0","hintShapeColor2":"8388736","hintShapeAlpha":"1","hintW":"0","hintH":"0","hintAuto":"true","hintShapeType":"2","text":""},"shadow":{"hasDropShadow":"false","shadowDistance":"4","shadowAngle":"270","shadowColor":"0","shadowAlpha":"0.6","shadowBlurX":"4","shadowBlurY":"4"},"cpName":"fbp","className":"com.mobiano.flipbook.movie.TAnnoMovie","H5Replay":"false","H5PlaybackNumber":"0","url":"files/pageConfig/KEMBANGKAN KEMAH KEMAH - LAGU PRAMUKA DENGAN LIRIK.mp4","skinColor":"10066329","skin":"Skin 1","sizeBool":"false","previewUrl":"","isShowTimer":"false"}],[]]}; bookConfig.isFlipPdf=true; var pages_information =[{pageColor:"16777215",pageIsStrech:"no"},{pageColor:"16777215",pageIsStrech:"no"},{pageColor:"16777215",pageIsStrech:"no"},{pageColor:"16777215",pageIsStrech:"no"},{pageColor:"16777215",pageIsStrech:"no"},{pageColor:"16777215",pageIsStrech:"no"},{pageColor:"16777215",pageIsStrech:"no"},{pageColor:"16777215",pageIsStrech:"no"},{pageColor:"16777215",pageIsStrech:"no"},{pageColor:"16777215",pageIsStrech:"no"},{pageColor:"16777215",pageIsStrech:"no"},{pageColor:"16777215",pageIsStrech:"no"},{pageColor:"16777215",pageIsStrech:"no"},{pageColor:"16777215",pageIsStrech:"no"},{pageColor:"16777215",pageIsStrech:"no"},{pageColor:"16777215",pageIsStrech:"no"},{pageColor:"16777215",pageIsStrech:"no"},{pageColor:"16777215",pageIsStrech:"no"},{pageColor:"16777215",pageIsStrech:"no"},{pageColor:"16777215",pageIsStrech:"no"},{pageColor:"16777215",pageIsStrech:"no"},{pageColor:"16777215",pageIsStrech:"no"}];	
	if(language&&language.length>0&&language[0]&&language[0].language){
		bookConfig.language=language[0].language;
	}
	
try{
	for(var i=0;pageEditor!=undefined&&i<pageEditor.length;i++){
		if(pageEditor[i].length==0){
			continue;
		}
		for(var j=0;j<pageEditor[i].length;j++){
			var anno=pageEditor[i][j];
			if(anno==undefined)continue;
			if(anno.overAlpha==undefined){
				anno.overAlpha=bookConfig.LinkAlpha;
			}
			if(anno.outAlpha==undefined){
				anno.outAlpha=0;
			}
			if(anno.downAlpha==undefined){
				anno.downAlpha=bookConfig.LinkAlpha;
			}
			if(anno.overColor==undefined){
				anno.overColor=bookConfig.LinkDownColor;
			}
			if(anno.downColor==undefined){
				anno.downColor=bookConfig.LinkDownColor;
			}
			if(anno.outColor==undefined){
				anno.outColor=bookConfig.LinkDownColor;
			}
			if(anno.annotype=='com.mobiano.flipbook.pageeditor.TAnnoLink'){
				anno.alpha=bookConfig.LinkAlpha;
			}
		}
	}
}catch(e){
}
try{
	$.browser.device = 2;
}catch(ee){
}