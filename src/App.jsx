import React, { useState, useEffect } from "react";

const Slide = ({ title, children, slideNumber, totalSlides }) => (
  <section className="h-screen flex flex-col justify-start  px-6 md:px-24 py-16 bg-gradient-to-br from-white via-blue-50 to-indigo-50 text-gray-800 relative overflow-hidden">
    {/* Decorative elements */}
    <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-blue-100 to-transparent rounded-full -translate-x-32 -translate-y-32 opacity-50"></div>
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-indigo-100 to-transparent rounded-full translate-x-48 translate-y-48 opacity-40"></div>

    <div className="relative z-10">
      {/* Slide header with elegant design */}
      <div className="flex items-start justify-between mb-10">
        <div>
          <div className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full text-white text-sm font-semibold mb-3 shadow-md">
            Slide {slideNumber}/{totalSlides}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent leading-tight">
            {title}
          </h1>
        </div>
        <div className="hidden md:block">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-2xl">{slideNumber}</span>
          </div>
        </div>
      </div>

      {/* Content with enhanced styling */}
      <div className="space-y-4 text-lg md:text-xl leading-relaxed max-w-4xl">
        {children}
      </div>

      {/* Slide footer */}
      <div className="fixed bottom-0 left-0 right-0 px-6 md:px-24 bg-white/80 backdrop-blur-sm z-40">
        <div className="flex justify-between items-center text-sm text-gray-500 border-t border-gray-200 py-4">
          <div className="font-medium">Deepfake Detection Platform</div>
          <div>Software Design & Architecture</div>
        </div>
      </div>


    </div>
  </section>
);

const EnhancedText = ({ children, className = "" }) => (
  <div className={`text-gray-700 ${className}`}>
    {children}
  </div>
);

const BulletList = ({ items, className = "" }) => (
  <ul className={`space-y-3 ml-4 ${className}`}>
    {items.map((item, index) => (
      <li key={index} className="flex items-start">
        <div className="flex-shrink-0 w-2 h-2 mt-3 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 mr-3"></div>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const Card = ({ title, items, className = "" }) => (
  <div className={`bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100 ${className}`}>
    {title && <h3 className="text-xl font-semibold text-blue-700 mb-4">{title}</h3>}
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li key={index} className="flex items-center text-gray-700">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mr-3"></span>
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const ProgressBar = ({ current, total }) => {
  const percentage = (current / total) * 100;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-2 bg-gray-100 z-50">
      <div
        className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-300"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};

const NavigationButtons = ({ currentSlide, totalSlides, onPrev, onNext }) => (
  <div className="fixed right-6 bottom-14 flex space-x-3 z-50">
    <button
      onClick={onPrev}
      disabled={currentSlide === 1}
      className={`px-4 py-2 rounded-lg font-medium transition-all ${currentSlide === 1
        ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
        : 'bg-white/90 backdrop-blur-sm text-blue-600 shadow-lg hover:shadow-xl hover:scale-105 border border-gray-200'}`}
    >
      ← Previous
    </button>
    <button
      onClick={onNext}
      disabled={currentSlide === totalSlides}
      className={`px-4 py-2 rounded-lg font-medium transition-all ${currentSlide === totalSlides
        ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
        : 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg hover:shadow-xl hover:scale-105'}`}
    >
      Next →
    </button>
  </div>
);

export default function EnhancedDeepfakeSlides() {
  const [currentSlide, setCurrentSlide] = useState(1);
  const totalSlides = 14;

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
      setCurrentSlide(prev => Math.min(prev + 1, totalSlides));
    } else if (e.key === 'ArrowLeft') {
      setCurrentSlide(prev => Math.max(prev - 1, 1));
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const scrollToSlide = (slideNum) => {
    setCurrentSlide(slideNum);
    const element = document.getElementById(`slide-${slideNum}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full relative">
      <ProgressBar current={currentSlide} total={totalSlides} />

      <NavigationButtons
        currentSlide={currentSlide}
        totalSlides={totalSlides}
        onPrev={() => scrollToSlide(currentSlide - 1)}
        onNext={() => scrollToSlide(currentSlide + 1)}
      />



      {/* Slide 1 */}
<div id="slide-1" onMouseEnter={() => setCurrentSlide(1)}>
  <Slide
    title="Deepfake Video Detection Platform Using Multimodal Learning"
    slideNumber={1}
    totalSlides={totalSlides}
  >
    {/* Scrollable container */}
    <div className="max-h-[calc(100vh-6rem)] overflow-y-auto space-y-6 px-2 md:px-0">
      <div className="text-2xl md:text-3xl font-light text-gray-600 mb-8">
        Systematic Review, Comparative Analysis, and Proposed Architecture
      </div>

      <Card
        title="Course Details"
        items={[
          "Course: Software Design and Architecture",
          <>
            Instructor: <span className="font-semibold">Madam Faryal Ishfaq</span>
          </>,
          "Semester: 5"
        ]}
        className="mb-8"
      />

      <div>
        <h3 className="text-2xl font-semibold text-blue-700 mb-4">Team Members</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {["Kamal Shah", "Muhammad Athar", "Rowaid Nawaz", "Muhammad Ehtisham", "Abu Talha"].map((member, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 text-center shadow-sm border border-blue-700"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold mx-auto mb-2">
                {member.charAt(0)}
              </div>
              <span className="font-medium text-gray-800">{member}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </Slide>
</div>


      {/* Slide 2 */}
      <div id="slide-2" onMouseEnter={() => setCurrentSlide(2)}>
        <Slide title="Introduction" slideNumber={2} totalSlides={totalSlides}>
          <div className="space-y-6">
            <EnhancedText>
              This project focuses on detecting deepfake videos using multimodal learning techniques.
              Deepfakes are synthetic media generated using deep neural networks that manipulate faces, voices, and speech.
            </EnhancedText>

            <div className="grid md:grid-cols-2 gap-8 mt-8">
              <Card
                title="Deepfake Techniques"
                items={["Face swapping", "Lip-sync manipulation", "Voice cloning"]}
              />
              <Card
                title="Potential Risks"
                items={["Misinformation", "Identity fraud", "Political manipulation", "Reputation damage"]}
              />
            </div>

            <EnhancedText className="mt-8 italic border-l-4 border-blue-400 pl-4 py-2 bg-blue-50/50 rounded-r-lg">
              Traditional detection systems analyze only visual content, but modern attacks manipulate both audio and video streams.
            </EnhancedText>
          </div>
        </Slide>
      </div>

      {/* Slide 3 */}
      <div id="slide-3" onMouseEnter={() => setCurrentSlide(3)}>
        <Slide title="Problem Statement" slideNumber={3} totalSlides={totalSlides}>
          <div className="space-y-6">
            <BulletList
              items={[
                "Many rely on visual artifacts that modern generators can hide.",
                "Some analyze only audio or only video.",
                "Most provide only a binary result (real/fake) without showing manipulated segments",
                "Few systems detect short manipulated intervals within longer authentic videos."
              ]}
            />

            <div className="mt-8 p-6 bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl border-l-4 border-red-400">
              <h4 className="text-xl font-semibold text-red-700 mb-3">This affects:</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {["Social Media", "Journalism", "Legal Investigations", "Public Trust"].map((domain, index) => (
                  <div key={index} className="text-center p-3 bg-white/70 rounded-lg shadow-sm">
                    <span className="font-medium text-gray-800">{domain}</span>
                  </div>
                ))}
              </div>
            </div>

            <EnhancedText className="mt-6 font-semibold text-blue-700">
              There is a need for multimodal systems with localization and consistency detection.
            </EnhancedText>
          </div>
        </Slide>
      </div>

      {/* Slide 4 */}
      <div id="slide-4" onMouseEnter={() => setCurrentSlide(4)}>
        <Slide title="Objectives" slideNumber={4} totalSlides={totalSlides}>
          <div className="space-y-6">
            <BulletList
              items={[
                "Study 10 major research papers",
                "Analyze datasets and detection methods",
                "Design research-grounded architecture",
                "Integrate audio-visual consistency modeling",
                "Support temporal localization",
                "Generate evidence-based reports"
              ]}
            />

            <div className="mt-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl">
              <h4 className="text-xl font-semibold text-green-700 mb-3">Expected Outcome</h4>
              <p className="text-lg text-gray-700">
                A structured detection platform design supported by research.
              </p>
            </div>
          </div>
        </Slide>
      </div>

      {/* Slide 5 */}
{/* Slide 5 */}
<div id="slide-5" onMouseEnter={() => setCurrentSlide(5)}>
  <Slide title="Background & Related Work" slideNumber={5} totalSlides={totalSlides}>
    
    {/* Scrollable content with grid layout */}
    <div className="space-y-6 max-h-[65vh] overflow-y-auto pr-4">
      
      {/* Existing Approaches in 2 columns */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <Card
          title="🖼️ Unimodal Detection"
          items={[
            "Visual artifact detection",
            "Audio spoofing detection",
            "Frame-level analysis",
            "Spectrogram examination"
          ]}
        />
        <Card
          title="🎭 Multimodal Detection"
          items={[
            "Audio-visual feature fusion",
            "Representation consistency modeling",
            "Lip-focused analysis",
            "Cross-modal attention"
          ]}
        />
      </div>

      {/* Limitations Card */}
      <Card
        title="⚠️ Limitations of Existing Methods"
        items={[
          "Overfitting to specific datasets",
          "Poor generalization across domains",
          "Weak temporal localization",
          "Reliance on simple synchronization checks",
          "Limited real-world applicability"
        ]}
        className="mb-6"
      />

      {/* Research Trends Card */}
      <Card
        title="📈 Major Research Trends"
        items={[
          "Multimodal feature alignment techniques",
          "Mouth-focused lip-sync detection",
          "Temporal inconsistency modeling",
          "Cross-modal consistency verification",
          "Segment-level deepfake localization"
        ]}
        className="mb-6"
      />

      {/* Research Papers by Team Members */}
      <div>
        <h3 className="text-2xl font-bold text-blue-700 mb-4">👥 Research Papers by Team Members</h3>
        
        {/* Grid for team members */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          
          {/* Kamal Shah */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold mr-3">
                K
              </div>
              <h4 className="font-bold text-blue-700 text-lg">Kamal Shah</h4>
            </div>
            
            <div className="space-y-4">
              <div className="p-3 bg-white/80 rounded-lg">
                <div className="flex items-start">
                  <span className="w-3 h-3 mt-2 rounded-full bg-blue-400 mr-2 flex-shrink-0"></span>
                  <div>
                    <b className="text-blue-600">Paper 1: FakeAVCeleb</b>
                    <ul className="mt-2 space-y-1 text-sm text-gray-700">
                      <li><b>Problem:</b> No independent audio/video manipulation datasets</li>
                      <li><b>Approach:</b> Created multimodal dataset with separate manipulations</li>
                      <li><b>Limitation:</b> Dataset-specific bias remains</li>
                      <li><b>Support:</b> Helps evaluate multimodal robustness</li>
                      <li><b>Research Gap:</b> Need cross-dataset generalization</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="p-3 bg-white/80 rounded-lg">
                <div className="flex items-start">
                  <span className="w-3 h-3 mt-2 rounded-full bg-blue-400 mr-2 flex-shrink-0"></span>
                  <div>
                    <b className="text-blue-600">Paper 2: LAV-DF</b>
                    <ul className="mt-2 space-y-1 text-sm text-gray-700">
                      <li><b>Problem:</b> Binary classification lacks localization</li>
                      <li><b>Approach:</b> Temporal annotations for localized deepfakes</li>
                      <li><b>Limitation:</b> Focused on specific attack types</li>
                      <li><b>Support:</b> Enables segment-level evaluation</li>
                      <li><b>Research Gap:</b> Need real-world deployment-ready localization</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Muhammad Athar */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-100">
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center text-white font-bold mr-3">
                M
              </div>
              <h4 className="font-bold text-green-700 text-lg">Muhammad Athar</h4>
            </div>
            
            <div className="space-y-4">
              <div className="p-3 bg-white/80 rounded-lg">
                <div className="flex items-start">
                  <span className="w-3 h-3 mt-2 rounded-full bg-green-400 mr-2 flex-shrink-0"></span>
                  <div>
                    <b className="text-green-600">Paper 3: AVFF</b>
                    <ul className="mt-2 space-y-1 text-sm text-gray-700">
                      <li><b>Problem:</b> Late fusion ignores feature relationships</li>
                      <li><b>Approach:</b> Feature-level audio-visual alignment</li>
                      <li><b>Limitation:</b> Requires careful embedding training</li>
                      <li><b>Support:</b> Guides cross-modal embedding design</li>
                      <li><b>Research Gap:</b> Adaptive fusion under noisy conditions</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="p-3 bg-white/80 rounded-lg">
                <div className="flex items-start">
                  <span className="w-3 h-3 mt-2 rounded-full bg-green-400 mr-2 flex-shrink-0"></span>
                  <div>
                    <b className="text-green-600">Paper 4: AV-Lip-Sync+</b>
                    <ul className="mt-2 space-y-1 text-sm text-gray-700">
                      <li><b>Problem:</b> Simple lip-sync checks are insufficient</li>
                      <li><b>Approach:</b> Uses AV-HuBERT embeddings for representation comparison</li>
                      <li><b>Limitation:</b> Performance depends on frontal face visibility</li>
                      <li><b>Support:</b> Inspires AV Consistency Model</li>
                      <li><b>Research Gap:</b> Robustness under occlusion</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Rowaid Nawaz */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-100">
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center text-white font-bold mr-3">
                R
              </div>
              <h4 className="font-bold text-purple-700 text-lg">Rowaid Nawaz</h4>
            </div>
            
            <div className="space-y-4">
              <div className="p-3 bg-white/80 rounded-lg">
                <div className="flex items-start">
                  <span className="w-3 h-3 mt-2 rounded-full bg-purple-400 mr-2 flex-shrink-0"></span>
                  <div>
                    <b className="text-purple-600">Paper 5: LIPINC</b>
                    <ul className="mt-2 space-y-1 text-sm text-gray-700">
                      <li><b>Problem:</b> Lip-sync deepfakes look visually realistic</li>
                      <li><b>Approach:</b> Mouth-region inconsistency detection</li>
                      <li><b>Limitation:</b> Limited to speaking segments</li>
                      <li><b>Support:</b> Justifies mouth cropping module</li>
                      <li><b>Research Gap:</b> Silent manipulation detection</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="p-3 bg-white/80 rounded-lg">
                <div className="flex items-start">
                  <span className="w-3 h-3 mt-2 rounded-full bg-purple-400 mr-2 flex-shrink-0"></span>
                  <div>
                    <b className="text-purple-600">Paper 6: Local Temporal Inconsistency</b>
                    <ul className="mt-2 space-y-1 text-sm text-gray-700">
                      <li><b>Problem:</b> Short manipulated intervals are missed</li>
                      <li><b>Approach:</b> Frame-wise discrepancy modeling</li>
                      <li><b>Limitation:</b> May increase false positives</li>
                      <li><b>Support:</b> Used for inconsistency curve design</li>
                      <li><b>Research Gap:</b> Better segmentation refinement</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Muhammad Ehtisham */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-4 border border-amber-100">
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold mr-3">
                E
              </div>
              <h4 className="font-bold text-amber-700 text-lg">Muhammad Ehtisham</h4>
            </div>
            
            <div className="space-y-4">
              <div className="p-3 bg-white/80 rounded-lg">
                <div className="flex items-start">
                  <span className="w-3 h-3 mt-2 rounded-full bg-amber-400 mr-2 flex-shrink-0"></span>
                  <div>
                    <b className="text-amber-600">Paper 7: SpeechForensics</b>
                    <ul className="mt-2 space-y-1 text-sm text-gray-700">
                      <li><b>Problem:</b> Generalization failure under distribution shift</li>
                      <li><b>Approach:</b> Offset-aware audiovisual modeling</li>
                      <li><b>Limitation:</b> Requires balanced datasets</li>
                      <li><b>Support:</b> Improves robustness in architecture</li>
                      <li><b>Research Gap:</b> Low-resource environments</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="p-3 bg-white/80 rounded-lg">
                <div className="flex items-start">
                  <span className="w-3 h-3 mt-2 rounded-full bg-amber-400 mr-2 flex-shrink-0"></span>
                  <div>
                    <b className="text-amber-600">Paper 8: Vigo</b>
                    <ul className="mt-2 space-y-1 text-sm text-gray-700">
                      <li><b>Problem:</b> Need segment-level forensic evidence</li>
                      <li><b>Approach:</b> Deepfake localization framework</li>
                      <li><b>Limitation:</b> Computationally intensive</li>
                      <li><b>Support:</b> Supports localization module</li>
                      <li><b>Research Gap:</b> Real-time localization</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Abu Talha - Full width on large screens */}
          <div className="lg:col-span-2 bg-gradient-to-br from-rose-50 to-red-50 rounded-xl p-4 border border-rose-100">
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-rose-500 to-red-600 flex items-center justify-center text-white font-bold mr-3">
                A
              </div>
              <h4 className="font-bold text-rose-700 text-lg">Abu Talha</h4>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-3 bg-white/80 rounded-lg">
                <div className="flex items-start">
                  <span className="w-3 h-3 mt-2 rounded-full bg-rose-400 mr-2 flex-shrink-0"></span>
                  <div>
                    <b className="text-rose-600">Paper 9: MDS</b>
                    <ul className="mt-2 space-y-1 text-sm text-gray-700">
                      <li><b>Problem:</b> No segmentation-based detection</li>
                      <li><b>Approach:</b> Multimodal segmentation network</li>
                      <li><b>Limitation:</b> Complex training requirements</li>
                      <li><b>Support:</b> Inspired time-interval detection</li>
                      <li><b>Research Gap:</b> Lightweight implementation</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="p-3 bg-white/80 rounded-lg">
                <div className="flex items-start">
                  <span className="w-3 h-3 mt-2 rounded-full bg-rose-400 mr-2 flex-shrink-0"></span>
                  <div>
                    <b className="text-rose-600">Paper 10: Audio-Visual Survey</b>
                    <ul className="mt-2 space-y-1 text-sm text-gray-700">
                      <li><b>Problem:</b> Fragmented research landscape</li>
                      <li><b>Approach:</b> Comprehensive review of detection strategies</li>
                      <li><b>Limitation:</b> Survey only, not implementation</li>
                      <li><b>Support:</b> Guided architecture synthesis</li>
                      <li><b>Research Gap:</b> Unified practical deployment models</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  </Slide>
</div>





      {/* Slide 6 */}
      <div id="slide-6" onMouseEnter={() => setCurrentSlide(6)}>
        <Slide title="Proposed Solution" slideNumber={6} totalSlides={totalSlides}>
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card
                items={[
                  "Audio and video extraction",
                  "Face detection and mouth cropping",
                  "Audio and visual embeddings",
                  "Cross-modal consistency comparison"
                ]}
              />
              <Card
                items={[
                  "Inconsistency scoring",
                  "Suspicious interval localization",
                  "Evidence-based reporting",
                  "Temporal segmentation"
                ]}
              />
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl text-center">
              <h4 className="text-2xl font-bold text-blue-700 mb-3">Key Innovation</h4>
              <p className="text-xl text-gray-700">
                Analyze deep audiovisual consistency in shared embedding space for precise manipulation detection
              </p>
            </div>
          </div>
        </Slide>
      </div>

      {/* Slide 7 */}
      <div id="slide-7" onMouseEnter={() => setCurrentSlide(7)}>
        <Slide title="System Architecture" slideNumber={7} totalSlides={totalSlides}>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: "Ingestion Layer", color: "from-blue-400 to-blue-500" },
                { title: "Preprocessing Layer", color: "from-blue-500 to-blue-600" },
                { title: "Feature Extraction", color: "from-blue-600 to-indigo-500" },
                { title: "Audio Model", color: "from-indigo-500 to-indigo-600" },
                { title: "Visual Model", color: "from-indigo-600 to-purple-500" },
                { title: "AV Consistency Model", color: "from-purple-500 to-purple-600" },
                { title: "Fusion Module", color: "from-purple-600 to-pink-500" },
                { title: "Localization Module", color: "from-pink-500 to-pink-600" },
                { title: "Reporting Module", color: "from-pink-600 to-rose-500" }
              ].map((module, index) => (
                <div key={index} className={`bg-gradient-to-r ${module.color} text-white p-4 rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-200`}>
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center mr-3 font-bold">
                      {index + 1}
                    </div>
                    <span className="font-semibold">{module.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Slide>
      </div>

      {/* Slide 8 */}
      <div id="slide-8" onMouseEnter={() => setCurrentSlide(8)}>
        <Slide title="Methodology / Implementation" slideNumber={8} totalSlides={totalSlides}>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-blue-700 mb-4">Tools & Technologies</h3>
              <div className="flex flex-wrap gap-3">
                {["Deep Learning Framework (PyTorch/TensorFlow)", "OpenCV for frame extraction", "Facial landmark detection", "Speech embedding models"].map((tool, index) => (
                  <span key={index} className="px-4 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 rounded-full font-medium">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-blue-700 mb-4">Key Processes</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <BulletList
                  items={[
                    "Audio extraction",
                    "Face detection and tracking",
                    "Mouth-region cropping",
                    "Embedding generation"
                  ]}
                />
                <BulletList
                  items={[
                    "Score fusion",
                    "Temporal segmentation"
                  ]}
                />
              </div>
            </div>
          </div>
        </Slide>
      </div>

      {/* Slide 9 */}
      <div id="slide-9" onMouseEnter={() => setCurrentSlide(9)}>
        <Slide title="Features / Modules" slideNumber={9} totalSlides={totalSlides}>
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              {[
                "Multimodal analysis pipeline",
                "Representation-level consistency detection",
                "Mouth-focused modeling",
                "Temporal inconsistency curve",
                "Suspicious interval localization",
                "Confidence scoring",
                "Evidence report generation",
                "Real-time processing capability"
              ].map((feature, index) => (
                <div key={index} className="flex items-center p-4 bg-white/80 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold mr-4">
                    {index + 1}
                  </div>
                  <span className="font-medium text-gray-800">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </Slide>
      </div>

      {/* Slide 10 */}
      <div id="slide-10" onMouseEnter={() => setCurrentSlide(10)}>
        <Slide title="Results & Demonstration" slideNumber={10} totalSlides={totalSlides}>
          <div className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <Card
                title="System Output Includes:"
                items={[
                  "Real/Fake classification",
                  "Confidence score",
                  "Time-wise inconsistency graph",
                  "Highlighted suspicious intervals"
                ]}
              />
              <Card
                title="What was achieved:"
                items={[
                  "Architecture grounded in 10 research papers",
                  "Multimodal integration",
                  "Localization capability",
                  "Research-based evaluation framework"
                ]}
              />
            </div>

            <div className="p-6 bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl">
              <h4 className="text-xl font-semibold text-green-700 mb-3">Visual Demonstration</h4>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-white/70 rounded-lg">
                  <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    ✓
                  </div>
                  <span className="font-medium">Input Video</span>
                </div>
                <div className="text-center p-4 bg-white/70 rounded-lg">
                  <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    ⚡
                  </div>
                  <span className="font-medium">Processing</span>
                </div>
                <div className="text-center p-4 bg-white/70 rounded-lg">
                  <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                    📊
                  </div>
                  <span className="font-medium">Detailed Report</span>
                </div>
              </div>
            </div>
          </div>
        </Slide>
      </div>

      {/* Slide 11 */}
      <div id="slide-11" onMouseEnter={() => setCurrentSlide(11)}>
        <Slide title="Evaluation & Discussion" slideNumber={11} totalSlides={totalSlides}>
          <div className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl">
                <h3 className="text-2xl font-bold text-green-700 mb-4">✅ Strengths</h3>
                <BulletList
                  items={[
                    "Research-grounded design",
                    "Multimodal robustness",
                    "Localization support",
                    "Explainable outputs"
                  ]}
                  className="text-green-800"
                />
              </div>

              <div className="p-6 bg-gradient-to-br from-amber-50 to-orange-100 rounded-2xl">
                <h3 className="text-2xl font-bold text-amber-700 mb-4">⚠️ Limitations</h3>
                <BulletList
                  items={[
                    "Dataset dependency",
                    "Visible speaking required",
                    "Computational complexity",
                  ]}
                  className="text-amber-800"
                />
              </div>
            </div>
          </div>
        </Slide>
      </div>

      {/* Slide 12 */}
      <div id="slide-12" onMouseEnter={() => setCurrentSlide(12)}>
        <Slide title="Conclusion" slideNumber={12} totalSlides={totalSlides}>
          <div className="space-y-6">
            <div className="p-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl">
              <BulletList
                items={[
                  "Reviewed 10 research papers on deepfake detection",
                  "Identified major trends in multimodal detection",
                  "Designed a structured platform architecture",
                  "Integrated feature alignment and temporal modeling",
                  "Proposed localization-supported detection"
                ]}
                className="text-lg"
              />
            </div>

            <div className="text-center mt-1">
              <div className="inline-block px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-full shadow-lg">
                The project demonstrates how research insights can be translated into a practical system design.
              </div>
            </div>
          </div>
        </Slide>
      </div>

      {/* Slide 13 */}
      <div id="slide-13" onMouseEnter={() => setCurrentSlide(13)}>
        <Slide title="Future Work" slideNumber={13} totalSlides={totalSlides}>
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Real-time deployment", icon: "⚡" },
                { title: "Lightweight optimization", icon: "📱" },
                { title: "Compression robustness", icon: "🎥" },
                { title: "Cross-language evaluation", icon: "🌍" },
                { title: "Mobile integration", icon: "📲" },
                { title: "Extended attack detection", icon: "🛡️" }
              ].map((item, index) => (
                <div key={index} className="p-6 bg-white/90 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <h4 className="font-semibold text-blue-700">{item.title}</h4>
                </div>
              ))}
            </div>
          </div>
        </Slide>
      </div>

      {/* Slide 14 */}
      <div id="slide-14" className="" onMouseEnter={() => setCurrentSlide(14)}>
        <Slide title="References" slideNumber={14} totalSlides={totalSlides}>
          <div className="space-y-4 ">
            <div className="grid md:grid-cols-2 gap-6">
              {[
                "FakeAVCeleb (2021)",
                "LAV-DF (2023)",
                "AVFF (2024)",
                "AV-Lip-Sync+ (2023)",
                "LIPINC (2024)",
                "Local Temporal Inconsistency (2025)",
                "SpeechForensics (2025)",
                "Vigo (2024)",
                "MDS (2021)",
                "Audio-Visual Deepfake Survey (2024)"
              ].map((reference, index) => (
                <div key={index} className="flex items-center  p-4 bg-gray-50/80 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-gray-400 to-gray-600 flex items-center justify-center text-white font-bold text-sm mr-4">
                    {index + 1}
                  </div>
                  <span className="text-gray-700">{reference}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center pb-28">
              <div className="inline-block px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold text-xl rounded-2xl shadow-xl">
                Thank You
              </div>
              <p className="mt-4 text-gray-600 ">Questions & Discussion</p>
            </div>
          </div>
        </Slide>
      </div>
    </div>
  );
}