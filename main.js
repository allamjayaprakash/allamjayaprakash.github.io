{
const $=id=>document.getElementById(id)||document.createElement('div');

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tl=(id,a)=>$(id).innerHTML=a.map(([t,b,s,u])=>`<li><time>${esc(t)}</time><div><b>${u?`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(b)}</a>`:esc(b)}</b>${s?`<span>${esc(s)}</span>`:''}</div></li>`).join('');
tl('exp',[
['Oct 2026 – present','Assistant Professor, Birla Institute of Technology Mesra','Department of Electronics and Communication Engineering, Ranchi'],
['Aug – Sep 2026','Assistant Professor, Adani University','Department of Information and Communication Technology, Ahmedabad'],
['Aug 2024 – Jul 2026','Post-Doctoral Fellow, United Arab Emirates University','Department of Electrical and Communication Engineering, Al Ain, Abu Dhabi'],
['Sep 2023 – Dec 2025','Senior Assistant Professor Gr-I, VIT Vellore','School of Computer Science and Engineering (SCOPE)'],
['Jul 2017 – Mar 2021','Junior Research Fellow & ML Algorithms Developer, NIT Rourkela','Project: Development of Advanced Holter Monitor with Extended Recording and Episode Detection'],
['Jun 2015 – Jun 2017','Assistant Professor, Tirumala College of Engineering, Guntur','Department of Electronics and Communication Engineering'],
['Dec 2012 – May 2015','Assistant Professor, Thandrapaparaya Institute of Science & Technology, Bobbili','Department of Electronics and Communication Engineering'],
['Nov 2010 – Dec 2012','Teaching Assistant, GMRIT, Rajam','']]);
tl('edu',[
['2024','Ph.D., National Institute of Technology Rourkela','Electronics & Communication – Artificial Intelligence · CGPA 8.97'],
['2010 – 2012','M.Tech., Digital Electronics and Communication Systems','GMRIT, JNTU Kakinada · First Class with Distinction'],
['2005 – 2009','B.Tech., Electronics and Communication Engineering','GITAS, JNTU Kakinada · First Class'],
['2003 – 2005','Intermediate (MPC)','First Class']]);
const cards=(id,a)=>$(id).innerHTML=a.map(([e,b,s,g])=>`<div class="card"><em class="${g?'g':''}">${esc(e)}</em><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('');
cards('pat',[
['US · Submitted 2026','System and method for continuous non-invasive blood glucose monitoring using a mobile device based on a multi-wavelength PPG signal','Application No. 19/679,968 · United Arab Emirates University'],
['UAE · Submitted 2026','Continuous non-invasive blood glucose monitoring using a multi-wavelength PPG signal','Application No. P2026-01691 · United Arab Emirates University'],
['GB · Granted 2025','Multi-Branch Biometric Sensor for ECG Authentication','Application No. 645639',1],
['GB · Granted 2025','Compact Computer Tool for Edge Node Allocation in Open RAN','Application No. 6456397',1],
['India · Granted 2025','Smart Glasses for Enhanced Navigation and Accessibility for the Visually Impaired','Indian Patent 419543-001',1],
['India · Granted 2022','A mobile-based cardiac health monitoring system using deep residual network','Indian Patent 202231071330',1],
['India · FER submitted','Object Detection and Navigation Device','Indian Patent 422399-001']]);
cards('books',[
['Elsevier · Edited book · Lead Editor','Molecular Sensing and Quantum-Enhanced Biomedical Intelligence for Precision Healthcare','With A. Bharat Kumar, K. K. Patro, H. Sharma and P. Pławiak · chapters due 2026, Scopus indexed'],
['Elsevier · Academic Press · 2026','Cutting-edge Computational Intelligence in Healthcare with Convolution and Kronecker Convolution-based Approaches','A. J. Prakash, K. K. Patro, P. Plawiak · ISBN 9780443330827'],
['Bentham Science · Editing stage','Artificial Intelligence for Healthcare: Methods, Tools, and Case Studies','Co-editor, 2026–2027']]);
const P=[
['j','Intelligent Breast Cancer Detection for Women’s Health: A CNN–FastKAN Hybrid Architecture with Strict Patient-Level Evaluation','IEEE Transactions on Consumer Electronics, 2026','https://doi.org/10.1109/tce.2026.3742490'],
['j','ToxFuse: A Dual-Stream Hybrid AI Framework for Toxic Comment Detection','IEEE Transactions on Computational Social Systems, 2026','https://doi.org/10.1109/tcss.2026.3742660'],
['j','SADR-Net: Squeeze-Attention Deconvolutional Residual Network for Channel Estimation and CSI Feedback in Massive MIMO','Physical Communication (Elsevier), 2026','https://doi.org/10.1016/j.phycom.2026.103421'],
['j','Information fusion for contactless respiration: facial imaging PPG and upper-torso motion in canonical subspace','Computers and Electrical Engineering, vol. 139, 2026','https://doi.org/10.1016/j.compeleceng.2026.111391'],
['j','The Statistical Unit Determines the Result: Image-Level versus Specimen-Level Evaluation in Liquid Crystal Microscopy','Materials Today Communications, 2026','https://doi.org/10.1016/j.mtcomm.2026.116401'],
['j','Real-Time Multimodal Attention-State Classification on Resource-Constrained Edge Devices via Hardware-Aware CNN','IEEE Access, 2026','https://doi.org/10.1109/access.2026.3705959'],
['j','Uncertainty-Aware Fourier-Encoded Attentive Bi-GRU for Non-Invasive Blood Glucose Estimation from PPG and GSR','Frontiers in Medical Technology, vol. 8, 2026','https://doi.org/10.3389/fmedt.2026.1979468'],
['j','A Lightweight Deep Learning Approach for Patient-Specific ECG Beat Classification Using Local and Long-Term Dependencies','Engineering Applications of Artificial Intelligence, vol. 152, 2025','https://doi.org/10.1016/j.engappai.2025.110754'],
['j','DieleNet: Dielectric Properties Based Breast Cancer Classification Using Deep Learning','Biomedical Signal Processing and Control, vol. 113, 2026'],
['j','Advances in machine and deep learning for ECG beat classification: a systematic review','Frontiers in Digital Health, vol. 7, 2025','https://doi.org/10.3389/fdgth.2025.1649923'],
['j','AdU-Net: Glacial Lake Extraction and Outburst Risk Evaluation using Satellite Imagery','IEEE Transactions on Artificial Intelligence, 2025','https://doi.org/10.1109/tai.2025.3608120'],
['j','MalNet-DAF: Dual-Attentive Fusion Deep Learning Model for Malaria Parasite Classification','IEEE Journal of Biomedical and Health Informatics, 2025','https://doi.org/10.1109/jbhi.2025.3593638'],
['j','BreastCancerNet: Flask-Enabled Attention-Driven Hybrid Dual DNN Framework for Real-Time Breast Cancer Prediction','IEEE Journal of Biomedical and Health Informatics, 2025','https://doi.org/10.1109/jbhi.2025.3550564'],
['j','Multi-stream Bi-GRU Network to Extract a Comprehensive Feature Set for ECG Signal Classification','Biomedical Signal Processing and Control, vol. 92, 2024','https://doi.org/10.1016/j.bspc.2024.106097'],
['j','Few-Shot Bioacoustics Event Detection using Transductive Inference with Data Augmentation','IEEE Sensors Letters, vol. 8, 2024','https://doi.org/10.1109/lsens.2024.3363021'],
['j','A Review of Shockable Arrhythmia Detection of ECG Signals Using Machine and Deep Learning','Int. J. of Applied Mathematics and Computer Science, vol. 34, 2024','https://doi.org/10.61822/amcs-2024-0034'],
['j','Human gait recognition using joint spatiotemporal modulation in deep CNNs','J. of Visual Communication and Image Representation, vol. 105, 2024','https://doi.org/10.1016/j.jvcir.2024.104322'],
['j','A Deformable CNN Architecture for Predicting Clinical Acceptability of ECG Signal','Biocybernetics and Biomedical Engineering, vol. 43, 2023'],
['j','Transparent and Explainable AI Technique for Patient-Specific ECG Beat Classification','IEEE Sensors Letters, 2023','https://doi.org/10.1109/lsens.2023.3268677'],
['j','A Deep Learning Technique for Biometric Authentication using ECG Beat Template Matching','Information (MDPI), vol. 14, 2023','https://doi.org/10.3390/info14020065'],
['j','SMARTSeiz: Deep Learning with Attention Mechanism for Seizure Recognition in IoT Healthcare Devices','IEEE Journal of Biomedical and Health Informatics, 2023','https://doi.org/10.1109/jbhi.2023.3336935'],
['j','Semi-supervised GANs for improved colorectal polyp classification using histopathological images','Information Sciences, vol. 658, 2023','https://doi.org/10.1016/j.ins.2023.120033'],
['j','Correlation-based data modeling framework for automatic diabetes prediction','BMC Bioinformatics, vol. 24, 2023'],
['j','Kronecker convolutions in deep learning for automated detection of kidney stones with coronal CT images','Information Sciences, vol. 640, 2023','https://doi.org/10.1016/j.ins.2023.119005'],
['j','SCovNet: Skip Connection-based Feature Union Deep Learning Technique for the Detection of COVID-19','Biocybernetics and Biomedical Engineering, vol. 43, 2023'],
['j','The Knowledge and Perception about COVID-19 among Medical Imaging Professionals','Health & Social Care in the Community, 2023','https://doi.org/10.1155/2023/5329930'],
['j','A novel approach for brain tumour detection using deep learning based technique','Biomedical Signal Processing and Control, vol. 82, 2023'],
['j','A New Approach to Data Analysis Using Machine Learning for Cybersecurity','Big Data and Cognitive Computing, vol. 7, 2023','https://doi.org/10.3390/bdcc7040176'],
['j','Capsule Network for the Identification of Individuals Using Quantized ECG Signal Images','IEEE Sensors Letters, vol. 6, 2022','https://doi.org/10.1109/lsens.2022.3195174'],
['j','BAED: A secured biometric authentication system using ECG signal based on deep learning','Biocybernetics and Biomedical Engineering, vol. 42, 2022','https://doi.org/10.1016/j.bbe.2022.08.004'],
['j','A Hybrid Approach of Deep Learning Technique for Real-time ECG Beat Classification','Int. J. of Applied Mathematics and Computer Science, vol. 32, 2022','https://doi.org/10.34768/amcs-2022-0033'],
['j','Automated Detection of Myocardial Infarction and Heart Conduction Disorders','Sensors, vol. 22, 2022','https://doi.org/10.3390/s22176503'],
['j','Real-Time Hand Gesture Recognition Using Fine-Tuned Convolutional Neural Network','Sensors, vol. 22, 2022','https://doi.org/10.3390/s22030706'],
['j','Deep Review of Machine Learning Techniques on Detection of Drowsiness using EEG Signal','IETE Journal of Research, 2021','https://doi.org/10.1080/03772063.2021.1913070'],
['j','Smartphone-Based Human Sitting Behaviors Recognition Using Inertial Sensor','Sensors, vol. 21, 2021','https://doi.org/10.3390/s21196652'],
['j','SpEC: A system for patient-specific ECG beat classification using a deep residual network','Biocybernetics and Biomedical Engineering, vol. 40, 2020','https://doi.org/10.1016/j.bbe.2020.08.001'],
['j','Optimized Feature Selection with Machine Learning for ECG Biometric Recognition','IETE Journal of Research, 2020','https://doi.org/10.1080/03772063.2020.1725663'],
['j','Detection of Cardiac Abnormalities in ECG Signal using Time-based Signal Processing','Int. J. of Computational Vision and Robotics, vol. 15, 2025','https://doi.org/10.1504/ijcvr.2025.143052'],
['c','A Hybrid CNN–SVR Framework for Non-Invasive Blood Glucose Estimation Using PPG Signals','ICERAI 2026, Ras Al Khaimah, UAE','https://doi.org/10.1109/icerai69511.2026.11494547'],
['c','Multi-Scale Feature Extraction for ECG Beat Classification Using a CNN–Transformer Network','IEEE ISCAS 2025, London, UK','https://doi.org/10.1109/iscas56072.2025.11043228'],
['c','Cuffless Blood Pressure Estimation Using Hybrid Deep Learning with Residual CNNs and Multi-Head Attention','IEEE BioCAS 2025, Abu Dhabi, UAE','https://doi.org/10.1109/biocas67066.2025.00012'],
['c','Multimodal Signal Edge-Optimised Deep Learning Model for Real-Time Auditory Attention Classification','IEEE BioCAS 2025, Abu Dhabi, UAE','https://doi.org/10.1109/biocas67066.2025.00013'],
['c','A Light Weight Deep Learning based Technique for Patient-Specific ECG Beat Classification — Best Paper Award','IEEE ICMACC 2022','https://doi.org/10.1109/icmacc54824.2022.10093600'],
['c','AAMI Standard Cardiac Arrhythmia Detection with Random Forest Using Mixed Features','IEEE INDICON 2019, Rajkot, India','https://doi.org/10.1109/indicon47234.2019.9030317'],
['c','Time–Time Transform and Pattern Recognition of Non-Stationary Signal Using Fuzzy Wavelet Neural Network','FICTA, Springer AISC vol. 199','https://doi.org/10.1007/978-3-642-35314-7_4'],
['b','Artificial intelligence-based biometric authentication using ECG signal','AI for Biometrics and Cybersecurity (IET), 2023'],
['b','Customized deep learning algorithm for drowsiness detection using single-channel EEG signal','AI-Based Brain-Computer Interface (Elsevier), 2022','https://doi.org/10.1016/b978-0-323-91197-9.00008-4'],
['b','EEG-based deep learning neural net for apnea detection','AI-Based Brain-Computer Interface (Elsevier), 2022','https://doi.org/10.1016/b978-0-323-91197-9.00010-2'],
['b','An Automated Diagnosis System for Cardiac Arrhythmia Classification','Analysis of Medical Modalities for Improved Diagnosis (CRC Press), 2021','https://doi.org/10.1201/9781003146810-13'],
['b','A system for automatic cardiac arrhythmia recognition using electrocardiogram signal','Bioelectronics and Medical Devices (Elsevier), 2019','https://doi.org/10.1016/b978-0-08-102420-1.00042-x'],
['b','Patient-Specific ECG Beat Classification using EMD and Deep Learning','Advanced Methods in Biomedical Signal Processing and Analysis (Elsevier), accepted','https://doi.org/10.1016/b978-0-323-85955-4.00007-7'],
['b','Empirical Wavelet Transform and Deep Learning based Technique for ECG Beat Detection','Advanced Methods in Biomedical Signal Processing and Analysis (Elsevier), accepted']];
window.PUBS=P;
const ol=$('pubs'),btns=[...document.querySelectorAll('.pubbar button')];
const show=k=>{ol.innerHTML=P.filter(p=>k=='all'||p[0]==k).map(p=>`<li><b>${esc(p[1])}</b><span>${esc(p[2])}</span>${p[3]?`<a class="plink" href="${esc(p[3])}" target="_blank" rel="noopener">Read paper ↗</a>`:''}</li>`).join('');btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==k))};
btns.forEach(b=>b.addEventListener('click',()=>show(b.dataset.k)));show('all');
document.getElementById('pubs')&&addEventListener('claude:export',e=>e.detail.setRows('#pubs',P.map(p=>({Title:p[1],Venue:p[2]}))));
const Y={};P.forEach(p=>{const m=p[2].match(/(?:19|20)\d\d/);if(m)Y[m[0]]=(Y[m[0]]||0)+1});
const ys=Object.keys(Y).sort(),mxY=Math.max(...Object.values(Y));
$('yrs').innerHTML=ys.map(y=>`<div><em>${Y[y]}</em><i style="height:${Y[y]/mxY*100}%"></i>${y}</div>`).join('');
const bar=$('prog');
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!still){
document.querySelectorAll('.stats b').forEach(el=>{const n=+el.textContent;let t0;const step=t=>{t0??=t;const k=Math.min((t-t0)/1400,1);el.textContent=Math.round(n*(1-(1-k)**3));if(k<1)requestAnimationFrame(step)};el.textContent='0';requestAnimationFrame(step)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('section>.wrap').forEach(el=>{el.classList.add('rv');io.observe(el)});
const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io2.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.tl li,.card,.areas div').forEach((el,i)=>{el.classList.add('st');el.style.transitionDelay=(i%4)*80+'ms';io2.observe(el)});
const sp=$('sparks');sp.innerHTML=Array.from({length:40},()=>`<i class="spark" style="left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*4}s"></i>`).join('');
const words=['AI for healthcare','ECG heartbeat classification','non-invasive glucose monitoring','edge AI for wearables','explainable deep learning','medical image analysis'];
const ty=$('typed');if(document.getElementById('typed')){let wi=0,ci=words[0].length,del=true;
const tick=()=>{const w=words[wi];ci+=del?-1:1;ty.textContent=w.slice(0,ci);let d=del?35:70;if(!del&&ci==w.length){del=true;d=1800}else if(del&&ci==0){del=false;wi=(wi+1)%words.length;d=300}setTimeout(tick,d)};setTimeout(tick,2200)}
const pic=document.querySelector('.pic'),hero=document.querySelector('.hero');
if(pic&&hero&&matchMedia('(hover:hover)').matches){hero.addEventListener('mousemove',e=>{const r=pic.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;pic.style.transform=`perspective(900px) rotateY(${x*14}deg) rotateX(${-y*14}deg)`});hero.addEventListener('mouseleave',()=>pic.style.transform='')}
}
tl('rol',[
['2027 – 2030','Editorial Board Member, International Journal of Applied Mathematics and Computer Science (AMCS)','University of Zielona Góra with De Gruyter Brill · indexed in SCIE and Scopus'],
['2026 – present','Associate Editor, IEEE Journal of Biomedical and Health Informatics','Artificial Intelligence section'],
['Lead Guest Editor','IEEE J-BHI Special Issue: Multimodal Edge-AI for Real-Time Digital Twins in Personalized Healthcare','With Prof. Mohamed Hammad, Dr. Hemant Sharma and Prof. Paweł Pławiak · submissions due 30 April 2027'],
['Guest Editor','IEEE J-BHI Special Issue','Role of AI and Explainable AI in Integrative Approaches for Healthcare Data Analysis'],
['Guest Editor','MDPI AI Special Issue','Intelligent Data-Driven Approaches for Next-Generation Medical Diagnosis and Healthcare Systems'],
['Dec 2025','International Advisory Board Member, 3rd ICACII 2025','Anurag University, Hyderabad, with Springer · Welcome message and advisory board listing'],
['Dec 2024 – present','Editor-in-Chief, Frontiers in Biomedical Signal Processing','icck.org/fbsp','https://www.icck.org/fbsp'],
['Jan 2025 – present','Academic Editor, PLOS Computational Biology',''],
['Dec 2024 – present','Academic Editor, Journal of Computational Optimization and Reasoning',''],
['Sep 2025 – present','Founding Editorial Board Member, SmartHealth (LumoScience)',''],
['2021 – present','Reviewer','PLOS ONE, IEEE Access, IEEE Sensors Journal, IEEE Trans. Cybernetics, IETE JR, BSPC, Expert Systems with Applications']]);
tl('aw',[
['2024','Listed in Stanford’s Top 2% Scientists',''],
['Fellow','Fellow, Institution of Electronics and Telecommunication Engineers (IETE)',''],
['2024','Senior Member, IEEE',''],
['2023','Best Paper Award, IEEE ICMACC-2022',''],
['2010, 2012, 2013','Qualified GATE','']]);
tl('tk',[
['2026','External Subject Matter Expert, faculty interview and selection','MIT World Peace University (MIT-WPU), Pune'],
['Aug 2026','Invited speaker, online Faculty Development Programme','VVCOE'],
['Mar 2026','Ethics and Best Practices in Writing for High-Impact Journals','Employee Development Program, VIT Andhra Pradesh (online)'],
['Feb 2026','Artificial Intelligence: Fundamentals and Engineering Applications','Industry expert talk, Manipal University Jaipur (online)'],
['Jan 2026','AI-Driven Biomedical Signal Intelligence for Real-Time Smart Healthcare Systems','UGC-MMTTC Refresher Course, Shri Mata Vaishno Devi University, Katra'],
['15–20 Dec 2025','Resource person: One-Week Online FDP on AI and IoT for Next Generation Smart Healthcare Systems (AINGS-2025)','Aditya Institute of Technology and Management (AITAM), Tekkali · with speakers from NIT Rourkela, IIT Kharagpur, NIT Trichy and DRDO'],
['Nov 2025','Future Intelligent Network Toward 6G: 5G and Beyond with SDR and Machine Learning','ATAL FDP, NIT Rourkela'],
['Feb 2025','Keynote: Next Gen Communications — Fundamentals and Future Perspective','ATAL Academy FDP, Tirumala Engineering College'],
['Jan 2025','Distributed Energy Resources: Transforming Grids with Renewable Technologies','Online workshop, NIT Jamshedpur'],
['30 Jul 2025','Resource person, one-day workshop: Awareness Programme on IETE','Tirumala Engineering College, Narasaraopet (in association with IETE)'],
['Apr 2024','Artificial Intelligence in Healthcare','FDP, Gonna Institute of Information Technology & Sciences'],
['2022','Artificial intelligence applications in engineering','SERB Karyashala workshop, NIT Rourkela']]);
}
