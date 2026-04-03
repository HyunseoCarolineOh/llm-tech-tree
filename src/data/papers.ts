export interface PaperStats {
  architecture: number;
  reasoning: number;
  alignment: number;
  agents: number;
  efficiency: number;
  scalability: number;
}

export interface Paper {
  id: string;
  year: number;
  title: string;
  authors: string;
  short: string;
  cat: string;
  stats: PaperStats;
  summary: string;
  significance: string;
  impact: string;
  reception: string;
  tags: string[];
  link: string;
  col: number;
  row: number;
  cx?: number;
  cy?: number;
}

export const papers: Paper[] = [
  {id:"transformer",year:2017,title:"Attention Is All You Need",authors:"Vaswani et al. (Google Brain)",short:"Transformer",cat:"foundation",
   stats:{architecture:98,reasoning:55,alignment:10,agents:30,efficiency:60,scalability:85},
   summary:"RNN·CNN 없이 셀프 어텐션만으로 시퀀스 변환 문제를 해결하는 Transformer 아키텍처 제안.",
   significance:"모든 현대 LLM의 직접 원조. 비전·오디오·단백질 구조까지 전파된 범용 아키텍처 혁명.",
   impact:"BERT, GPT 전 계열, T5, PaLM, LLaMA, Mistral 등 이후 모든 LLM의 직접 토대. Efficient Transformer 연구 수십 개 촉발.",
   reception:"Google Scholar 인용 10만 회 이상(2025 기준). NeurIPS 2017 최다 인용. '지난 10년 최고 ML 논문' 설문 압도적 1위.",
   tags:["NeurIPS 2017","아키텍처","셀프 어텐션"],link:"https://arxiv.org/abs/1706.03762",col:4,row:0},

  {id:"ppo",year:2017,title:"Proximal Policy Optimization (PPO)",authors:"Schulman et al. (OpenAI)",short:"PPO",cat:"align",
   stats:{architecture:20,reasoning:40,alignment:90,agents:55,efficiency:70,scalability:50},
   summary:"정책 업데이트 크기를 클리핑으로 제한하는 PPO 알고리즘. 안정적이고 샘플 효율적인 강화학습 달성.",
   significance:"RLHF 파이프라인의 핵심 RL 알고리즘. InstructGPT·ChatGPT의 실질적 훈련 엔진.",
   impact:"InstructGPT, ChatGPT, Claude 등 모든 정렬 모델에 직접 적용. DPO 등 PPO 대체 연구의 비교 기준.",
   reception:"강화학습 분야 최다 인용 논문 중 하나. 단순성 덕분에 재현성 높아 학계 표준 베이스라인으로 정착.",
   tags:["arXiv 2017","강화학습","RLHF 엔진"],link:"https://arxiv.org/abs/1707.06347",col:8,row:0},

  {id:"bert",year:2018,title:"BERT: Pre-training of Deep Bidirectional Transformers",authors:"Devlin et al. (Google)",short:"BERT",cat:"foundation",
   stats:{architecture:85,reasoning:65,alignment:30,agents:15,efficiency:55,scalability:60},
   summary:"마스킹된 토큰 예측(MLM)·다음 문장 예측(NSP)으로 양방향 트랜스포머 사전학습. 11개 NLP 벤치마크 동시 SOTA.",
   significance:"'사전학습 + 파인튜닝' 패러다임을 NLP에 완전히 정착시킨 논문.",
   impact:"RoBERTa, ALBERT, DistilBERT, ELECTRA 등 수십 개 파생 모델 탄생. 검색·분류·NER 등 산업 NLP 파이프라인의 표준.",
   reception:"Google Scholar 인용 10만 회 이상. NAACL 2019 Best Long Paper.",
   tags:["NAACL 2019","사전학습","MLM"],link:"https://arxiv.org/abs/1810.04805",col:2,row:1},

  {id:"scalinglaw",year:2020,title:"Scaling Laws for Neural Language Models",authors:"Kaplan et al. (OpenAI)",short:"Scaling Laws",cat:"scale",
   stats:{architecture:40,reasoning:35,alignment:15,agents:10,efficiency:65,scalability:98},
   summary:"모델 크기·데이터량·연산량이 각각 독립적으로 멱함수(power-law) 관계로 손실에 영향을 미침을 수학적 분석.",
   significance:"LLM 투자 결정의 이론적 근거. '더 크게 만들면 더 좋아진다'는 직관에 수식을 부여.",
   impact:"GPT-3 175B 설계 근거. PaLM, Megatron-Turing NLG 등 초대형 모델 투자 결정에 직접 인용.",
   reception:"ML 커뮤니티 '모든 LLM 연구자 필독 논문'. 멱함수 관계가 비전·오디오에서도 성립함이 확인됨.",
   tags:["arXiv 2020","스케일링","멱함수 법칙"],link:"https://arxiv.org/abs/2001.08361",col:6,row:2},

  {id:"gpt3",year:2020,title:"Language Models are Few-Shot Learners (GPT-3)",authors:"Brown et al. (OpenAI)",short:"GPT-3",cat:"scale",
   stats:{architecture:70,reasoning:60,alignment:25,agents:40,efficiency:30,scalability:92},
   summary:"175B 파라미터 GPT-3가 프롬프트 예시 몇 개만으로 다양한 태스크 수행. 인컨텍스트 러닝(ICL) 개념 체계화.",
   significance:"'파인튜닝 없는 범용 AI' 가능성을 실증. LLM-as-a-Service 비즈니스 모델의 직접 계기.",
   impact:"InstructGPT→ChatGPT 로드맵 시작. GitHub Copilot 등 코드 생성 서비스 탄생. ICL 연구 수십 개 촉발.",
   reception:"NeurIPS 2020 최다 다운로드. API 대기자 수십만 명. AI 산업 투자 폭발의 신호탄.",
   tags:["NeurIPS 2020","175B","Few-Shot","ICL"],link:"https://arxiv.org/abs/2005.14165",col:4,row:2},

  {id:"rag",year:2020,title:"Retrieval-Augmented Generation (RAG)",authors:"Lewis et al. (Meta AI / UCL)",short:"RAG",cat:"rag",
   stats:{architecture:50,reasoning:55,alignment:30,agents:65,efficiency:70,scalability:45},
   summary:"외부 문서 검색기(DPR)와 생성 모델을 결합하는 RAG 프레임워크. 런타임 검색으로 파라미터 외부에 지식 저장.",
   significance:"환각 감소와 지식 최신성 유지를 동시에 달성. 엔터프라이즈 LLM 시스템의 표준 설계 패턴.",
   impact:"LangChain, LlamaIndex 등 RAG 프레임워크 생태계 형성. ChatGPT 플러그인, Bing Chat, Perplexity AI의 개념적 선구자.",
   reception:"NeurIPS 2020 발표 후 산업계 빠르게 채택. '가장 실용적인 NLP 논문'으로 평가.",
   tags:["NeurIPS 2020","검색 증강","DPR"],link:"https://arxiv.org/abs/2005.11401",col:1,row:2},

  {id:"lora",year:2021,title:"LoRA: Low-Rank Adaptation of Large Language Models",authors:"Hu et al. (Microsoft Research)",short:"LoRA",cat:"foundation",
   stats:{architecture:75,reasoning:30,alignment:45,agents:25,efficiency:97,scalability:60},
   summary:"가중치 행렬 업데이트를 저랭크 분해로 근사해 소수의 파라미터만 학습. 전체 파인튜닝 대비 파라미터 1만 배 감소.",
   significance:"파인튜닝 비용 혁신. 개인 연구자도 대형 모델을 파인튜닝할 수 있다는 민주화의 기술적 토대.",
   impact:"QLoRA, AdaLoRA, DoRA 등 수십 개 파생 기법 탄생. HuggingFace PEFT 라이브러리의 핵심.",
   reception:"ICLR 2022 발표 후 빠르게 업계 표준으로 정착. 오픈소스 커뮤니티에서 폭발적으로 사용됨.",
   tags:["ICLR 2022","저랭크","PEFT"],link:"https://arxiv.org/abs/2106.09685",col:2,row:3},

  {id:"webgpt",year:2021,title:"WebGPT: Browser-assisted QA with Human Feedback",authors:"Nakano et al. (OpenAI)",short:"WebGPT",cat:"agent",
   stats:{architecture:30,reasoning:50,alignment:55,agents:85,efficiency:40,scalability:35},
   summary:"GPT 모델이 실제 웹 브라우저를 사용해 정보를 검색·인용하며 질문에 답하도록 훈련.",
   significance:"웹 검색 에이전트의 직접 선구자. LLM이 외부 환경과 상호작용하는 도구 사용 에이전트의 가능성 첫 실증.",
   impact:"Bing Chat, ChatGPT 브라우징 플러그인, Perplexity AI 등 검색 통합 LLM 서비스의 개념적 원조.",
   reception:"OpenAI 내부 프로젝트로 시작해 검색 통합 AI 서비스 개발의 기술적 참고 논문이 됨.",
   tags:["arXiv 2021","웹 검색","도구 사용"],link:"https://arxiv.org/abs/2112.09332",col:0,row:3},

  {id:"cot",year:2022,title:"Chain-of-Thought Prompting Elicits Reasoning in LLMs",authors:"Wei et al. (Google Brain)",short:"CoT",cat:"reasoning",
   stats:{architecture:20,reasoning:97,alignment:25,agents:50,efficiency:35,scalability:55},
   summary:"'단계별 사고 과정'을 프롬프트 예시에 포함시키면 LLM의 수학·논리 추론 능력이 대폭 향상됨을 실증.",
   significance:"프롬프트 엔지니어링의 가장 중요한 발견. '추론은 훈련이 아니라 프롬프팅으로 이끌어낼 수 있다'는 패러다임 전환.",
   impact:"Self-Consistency, Tree-of-Thoughts, Self-Refine, OPRO, Reflexion 등 수십 개 추론 기법의 직접 원류. o1/R1의 개념적 선조.",
   reception:"NeurIPS 2022 Oral. '지난 5년 NLP 최고 논문' 설문 상위권. 모든 LLM 평가 벤치마크에서 CoT가 표준 설정으로 채택.",
   tags:["NeurIPS 2022","추론","CoT"],link:"https://arxiv.org/abs/2201.11903",col:7,row:4},

  {id:"instructgpt",year:2022,title:"Training LMs to Follow Instructions with Human Feedback",authors:"Ouyang et al. (OpenAI)",short:"InstructGPT",cat:"align",
   stats:{architecture:30,reasoning:55,alignment:97,agents:40,efficiency:45,scalability:60},
   summary:"SFT → 보상 모델 → PPO 3단계 RLHF 파이프라인으로 GPT-3를 인간 선호에 맞게 정렬.",
   significance:"ChatGPT의 직접 전신. '유용하고 해롭지 않은 AI' 구현의 기술 표준. RLHF 파이프라인이 LLM 훈련의 기본 절차로 정착.",
   impact:"ChatGPT, Claude, Gemini 등 모든 상용 챗봇의 훈련 기반. DPO, RLAIF, CAI 등 RLHF 개선 연구의 기준점.",
   reception:"NeurIPS 2022 Oral. ChatGPT 출시와 함께 AI 업계 가장 중요한 논문 중 하나로 평가.",
   tags:["NeurIPS 2022","RLHF","SFT","정렬 기준"],link:"https://arxiv.org/abs/2203.02155",col:5,row:4},

  {id:"selfcons",year:2022,title:"Self-Consistency Improves Chain of Thought Reasoning",authors:"Wang et al. (Google Brain)",short:"Self-Consist.",cat:"reasoning",
   stats:{architecture:15,reasoning:90,alignment:20,agents:35,efficiency:50,scalability:40},
   summary:"동일 질문에 다양한 CoT 추론 경로를 여러 번 샘플링한 후 다수결로 최종 답변 결정.",
   significance:"'하나의 정답 경로'가 아닌 '다양한 경로의 앙상블'이라는 추론 패러다임 제시.",
   impact:"수학 올림피아드 등 고난도 추론 태스크의 표준 기법. Tree-of-Thoughts의 직접 선구자.",
   reception:"ICLR 2023. 간단한 아이디어임에도 일관된 성능 향상으로 즉시 채택됨.",
   tags:["ICLR 2023","앙상블","다수결"],link:"https://arxiv.org/abs/2203.11171",col:9,row:4},

  {id:"chinchilla",year:2022,title:"Training Compute-Optimal LLMs (Chinchilla)",authors:"Hoffmann et al. (DeepMind)",short:"Chinchilla",cat:"scale",
   stats:{architecture:35,reasoning:30,alignment:15,agents:10,efficiency:90,scalability:95},
   summary:"주어진 연산 예산에서 모델 크기와 학습 토큰 수를 동등하게 늘려야 최적임을 밝힘.",
   significance:"'더 큰 모델'이 아니라 '더 많은 데이터'의 중요성 부각. 모델 크기 경쟁에서 데이터 효율 경쟁으로 패러다임 전환.",
   impact:"LLaMA, Mistral, Phi 등 이후 효율 모델 설계의 이론적 근거. '오래 학습한 소형 모델이 대형 모델을 이긴다' 철학 정착.",
   reception:"ICML 2022. 구글·Meta·Anthropic 등 주요 AI 연구소의 모델 설계 전략을 근본적으로 바꾼 논문.",
   tags:["ICML 2022","최적 스케일","데이터 효율"],link:"https://arxiv.org/abs/2203.15556",col:6,row:4},

  {id:"palm",year:2022,title:"PaLM: Scaling Language Modeling with Pathways",authors:"Chowdhery et al. (Google)",short:"PaLM",cat:"scale",
   stats:{architecture:65,reasoning:70,alignment:30,agents:35,efficiency:40,scalability:95},
   summary:"540B 파라미터 모델을 Pathways로 6144개 TPU에서 학습. 다단계 추론, 코드 생성 등 이머전트 능력 다수 발견.",
   significance:"구글의 대형 모델 경쟁력 입증. 이머전트 능력의 구체적 사례를 대규모로 기록.",
   impact:"PaLM-E(로봇), Med-PaLM(의학) 등 도메인 특화 모델 확장. Gemini 개발의 직접 전단계.",
   reception:"JMLR 2023. 초대형 모델 훈련 기술의 이정표. BIG-Bench에서의 이머전스 분석이 특히 많이 인용됨.",
   tags:["JMLR 2023","540B","Pathways"],link:"https://arxiv.org/abs/2204.02311",col:4,row:4},

  {id:"emergence",year:2022,title:"Emergent Abilities of Large Language Models",authors:"Wei et al. (Google / Stanford)",short:"Emergence",cat:"scale",
   stats:{architecture:25,reasoning:60,alignment:20,agents:15,efficiency:30,scalability:92},
   summary:"규모 임계점에서 예측 불가능하게 새로운 능력이 갑자기 출현(이머전스)하는 현상을 137개 태스크에서 체계적 분석.",
   significance:"스케일링의 질적 전환 가능성 제시. AGI 논의와 LLM 거버넌스 정책에 직접 영향.",
   impact:"초대형 모델 투자의 정당화 근거. 이후 '이머전스는 지표 선택 인공물'이라는 반박 논쟁 발생.",
   reception:"TMLR 2022. 논문보다 이머전스 개념 자체가 미디어·정책 토론에서 광범위하게 인용됨.",
   tags:["TMLR 2022","이머전스","137 태스크"],link:"https://arxiv.org/abs/2206.07682",col:3,row:4},

  {id:"react",year:2022,title:"ReAct: Synergizing Reasoning and Acting in LLMs",authors:"Yao et al. (Princeton / Google)",short:"ReAct",cat:"agent",
   stats:{architecture:30,reasoning:78,alignment:25,agents:96,efficiency:45,scalability:50},
   summary:"생각(Reasoning)과 행동(Acting)을 교차 수행하는 ReAct 프레임워크. 도구 사용·검색·계획·실행 루프를 반복.",
   significance:"LLM 에이전트 설계의 가장 중요한 기반 논문. 모든 에이전트 프레임워크의 직접 원조.",
   impact:"LangChain 에이전트 체인 직접 채택. Reflexion, Voyager 등 에이전트 기억 연구의 직접 선구자.",
   reception:"ICLR 2023. 에이전트 분야 최다 인용 논문 중 하나. 산업계에서 즉시 채택.",
   tags:["ICLR 2023","Reason+Act","도구 에이전트"],link:"https://arxiv.org/abs/2210.03629",col:1,row:4},

  {id:"cai",year:2022,title:"Constitutional AI: Harmlessness from AI Feedback",authors:"Bai et al. (Anthropic)",short:"Const. AI",cat:"align",
   stats:{architecture:20,reasoning:50,alignment:96,agents:30,efficiency:60,scalability:55},
   summary:"AI 스스로 헌법적 원칙(Constitution)을 기반으로 자신의 출력을 비판·수정하는 RLAIF 방식.",
   significance:"RLHF의 인간 노동 의존성을 줄이는 대안. Claude 모델 패밀리의 핵심 정렬 기법.",
   impact:"Claude 1·2·3 모델의 직접 훈련 기반. '원칙 기반 AI 정렬' 접근법을 업계에 확산.",
   reception:"Anthropic의 외부 공개 연구로 AI 안전 커뮤니티에서 높이 평가.",
   tags:["arXiv 2022","RLAIF","헌법 원칙"],link:"https://arxiv.org/abs/2212.08073",col:5,row:5},

  {id:"hyde",year:2022,title:"Precise Zero-Shot Dense Retrieval without Relevance Labels (HyDE)",authors:"Gao et al. (CMU)",short:"HyDE",cat:"rag",
   stats:{architecture:30,reasoning:55,alignment:20,agents:60,efficiency:65,scalability:40},
   summary:"LLM으로 가상의 답변 문서(Hypothetical Document)를 생성한 후, 해당 문서 임베딩으로 실제 문서를 검색.",
   significance:"질의-문서 도메인 불일치 문제를 LLM 생성 능력으로 해결. RAG 검색 정확도 크게 향상.",
   impact:"LangChain, LlamaIndex에 HyDE 모듈로 통합. Step-Back Prompting, Multi-Query Retrieval 등의 선구자.",
   reception:"ACL 2023. 구현 단순성과 일관된 성능 향상으로 RAG 실무자들에게 빠르게 채택됨.",
   tags:["ACL 2023","가상 문서","제로샷 검색"],link:"https://arxiv.org/abs/2212.10496",col:0,row:5},

  {id:"llama",year:2023,title:"LLaMA: Open and Efficient Foundation Language Models",authors:"Touvron et al. (Meta AI)",short:"LLaMA",cat:"foundation",
   stats:{architecture:80,reasoning:60,alignment:40,agents:40,efficiency:82,scalability:75},
   summary:"공개 데이터만으로 학습한 7B~65B 오픈소스 언어 모델. GPT-3 수준 성능 달성. Chinchilla 법칙 적용.",
   significance:"오픈소스 LLM 생태계의 폭발적 성장 촉발. 개인 연구자도 경쟁력 있는 LLM을 만들 수 있다는 민주화 증명.",
   impact:"Alpaca, Vicuna, WizardLM 등 수백 개 파생 모델 탄생. 한국어 LLM(EEVE, EXAONE 등) 학습 기반.",
   reception:"오픈소스 커뮤니티에서 즉각 채택. WandB 역사상 가장 많이 파인튜닝된 모델로 기록.",
   tags:["arXiv 2023","오픈소스","7B–65B"],link:"https://arxiv.org/abs/2302.13971",col:2,row:6},

  {id:"toolformer",year:2023,title:"Toolformer: LMs Can Teach Themselves to Use Tools",authors:"Schick et al. (Meta AI)",short:"Toolformer",cat:"agent",
   stats:{architecture:40,reasoning:55,alignment:30,agents:90,efficiency:60,scalability:45},
   summary:"LLM이 스스로 API 호출 시점과 방식을 학습하는 자기지도 학습 기법. 도구를 텍스트 내에 인라인으로 호출.",
   significance:"인간 감독 없는 도구 사용 학습 가능성 실증. GPT-4 Function Calling의 개념적 선구자.",
   impact:"GPT-4 Function Calling, Claude Tool Use, Gemini Function Calling 등 현재 LLM API 도구 통합의 직접 선구자.",
   reception:"ACL 2023. 자기지도 방식의 도구 학습이 기존 방식 대비 효율적임을 보여 에이전트 연구 커뮤니티에서 높이 평가.",
   tags:["ACL 2023","자기지도","API 호출"],link:"https://arxiv.org/abs/2302.04761",col:0,row:6},

  {id:"gpt4",year:2023,title:"GPT-4 Technical Report",authors:"OpenAI",short:"GPT-4",cat:"foundation",
   stats:{architecture:90,reasoning:88,alignment:80,agents:70,efficiency:65,scalability:90},
   summary:"멀티모달(이미지+텍스트) 입력을 받는 대규모 모델. 전문가 시험 상위 10% 수준. 예측 가능한 스케일링 도입.",
   significance:"상용 LLM의 사실상 기준점. 멀티모달 LLM 시대의 시작. '전문가 시험 통과'가 AI 역량 기준으로 정착.",
   impact:"Copilot, ChatGPT Plus의 직접 엔진. 의료·법률·교육 분야 AI 도입 가속화. GPT-4V로 멀티모달 응용 붐 촉발.",
   reception:"기술 보고서임에도 2023년 가장 많이 인용된 LLM 문서. AI 정책 논의에서 공식 증거로 활용.",
   tags:["arXiv 2023","멀티모달","GPT-4V"],link:"https://arxiv.org/abs/2303.08774",col:4,row:6},

  {id:"autogpt",year:2023,title:"AutoGPT / HuggingGPT (JARVIS)",authors:"Significant Gravitas / Shen et al.",short:"AutoGPT",cat:"agent",
   stats:{architecture:35,reasoning:65,alignment:30,agents:93,efficiency:30,scalability:55},
   summary:"LLM이 목표를 서브태스크로 분해하고 외부 도구와 API를 자율적으로 호출하며 장기 목표를 달성.",
   significance:"'자율 에이전트' 개념을 대중에게 각인시킨 분기점. GitHub 스타 역대 최단 기간 10만 달성.",
   impact:"BabyAGI, AgentGPT, CrewAI, LangGraph 등 에이전트 프레임워크 생태계 폭발. OpenAI Assistants API 출시 자극.",
   reception:"GitHub 수십만 스타. 기술적 완성도 논란에도 '에이전트 시대'의 시작을 알린 문화적 이정표.",
   tags:["arXiv 2023","자율 에이전트","멀티 도구"],link:"https://arxiv.org/abs/2303.17580",col:1,row:7},

  {id:"reflexion",year:2023,title:"Reflexion: Language Agents with Verbal Reinforcement Learning",authors:"Shinn et al. (Northeastern / MIT / Princeton)",short:"Reflexion",cat:"agent",
   stats:{architecture:20,reasoning:75,alignment:35,agents:92,efficiency:50,scalability:40},
   summary:"에이전트가 실패 경험을 언어적 반성(Verbal Reflection)으로 기억하고 다음 시도에 활용. 외부 RL 없이 시행착오 학습.",
   significance:"'실패로부터 배우는 AI'의 실용적 첫 구현. 에이전트의 기억·반성·개선 루프를 언어로 구현.",
   impact:"Voyager의 자기 개선 메커니즘에 직접 영향. 코딩 에이전트(Devin 등)의 반복 시도·수정 메커니즘의 개념적 기반.",
   reception:"NeurIPS 2023. 'ReAct 이후 가장 중요한 에이전트 논문'으로 에이전트 커뮤니티에서 평가.",
   tags:["NeurIPS 2023","언어적 RL","반성"],link:"https://arxiv.org/abs/2303.11366",col:0,row:7},

  {id:"llava",year:2023,title:"LLaVA: Visual Instruction Tuning",authors:"Liu et al. (UW-Madison / Microsoft)",short:"LLaVA",cat:"multimodal",
   stats:{architecture:72,reasoning:60,alignment:45,agents:40,efficiency:70,scalability:65},
   summary:"GPT-4로 생성된 시각 인스트럭션 데이터로 LLaMA를 파인튜닝해 시각-언어 인스트럭션 팔로잉 모델 구현.",
   significance:"오픈소스 멀티모달 LLM의 기준. GPT-4V의 오픈소스 대안으로 수백 개 파생 모델 촉발.",
   impact:"LLaVA-1.5, LLaVA-NeXT, BakLLaVA, InternVL 등 수백 개 오픈소스 멀티모달 모델의 아키텍처 기반.",
   reception:"NeurIPS 2023. 간결한 아키텍처임에도 강력한 성능으로 멀티모달 연구 커뮤니티에서 폭발적으로 채택.",
   tags:["NeurIPS 2023","비전-언어","오픈소스 VLM"],link:"https://arxiv.org/abs/2304.08485",col:3,row:7},

  {id:"genagents",year:2023,title:"Generative Agents: Interactive Simulacra of Human Behavior",authors:"Park et al. (Stanford / Google)",short:"Gen. Agents",cat:"agent",
   stats:{architecture:30,reasoning:65,alignment:55,agents:95,efficiency:35,scalability:50},
   summary:"25개의 LLM 에이전트가 소도시를 시뮬레이션. 기억 스트림·반영(Reflection)·계획 모듈로 자율적 사회 행동 생성.",
   significance:"멀티 에이전트 시뮬레이션의 가능성 입증. '기억-반영-계획' 3모듈 구조가 에이전트 설계 표준으로 정착.",
   impact:"MetaGPT, AutoGen 등 멀티 에이전트 프레임워크 설계에 반영. 사회과학 시뮬레이션, RPG 게임 AI에 직접 영향.",
   reception:"CHI 2023 Best Paper. '2023 AI 분야 가장 흥미로운 논문'으로 다수 미디어 선정.",
   tags:["CHI 2023 Best Paper","멀티 에이전트","시뮬레이션"],link:"https://arxiv.org/abs/2304.03442",col:2,row:7},

  {id:"sparks",year:2023,title:"Sparks of Artificial General Intelligence",authors:"Bubeck et al. (Microsoft Research)",short:"Sparks of AGI",cat:"scale",
   stats:{architecture:50,reasoning:85,alignment:60,agents:55,efficiency:30,scalability:80},
   summary:"GPT-4가 수학·코딩·법률·의학·창작 등 광범위한 분야에서 전문가 수준에 근접함을 체계적 분석. 200+ 페이지 보고서.",
   significance:"GPT-4의 능력을 학문적으로 기록한 중요 문서. AI 일반 지능 가능성에 대한 학계·정책 토론 촉발.",
   impact:"EU AI Act, 미국 행정명령 등 AI 거버넌스 정책 논의에서 GPT-4 능력의 공식 증거로 인용.",
   reception:"arXiv 논문임에도 100만 회 이상 다운로드. 학계·언론·정책 영역에서 동시에 광범위하게 인용.",
   tags:["arXiv 2023","AGI 논쟁","정책 영향"],link:"https://arxiv.org/abs/2303.12528",col:5,row:7},

  {id:"tot",year:2023,title:"Tree of Thoughts: Deliberate Problem Solving with LLMs",authors:"Yao et al. (Princeton / DeepMind)",short:"Tree of Thoughts",cat:"reasoning",
   stats:{architecture:25,reasoning:95,alignment:20,agents:60,efficiency:40,scalability:50},
   summary:"문제 해결을 트리 탐색으로 모델링. '사고 단계'를 노드로 두고 BFS/DFS로 탐색하며 역추적 가능한 추론 구현.",
   significance:"CoT의 단일 경로 한계 극복. 복잡한 계획·수학 문제에서 큰 성능 향상. o1 계열의 개념적 전신.",
   impact:"OpenAI o1의 내부 추론 트리 개념에 영향. DeepSeek-R1의 탐색 기반 추론 설계에 반영.",
   reception:"NeurIPS 2023. '추론 능력의 한계를 넘는 방법'으로 o1 발표 이후 재조명됨.",
   tags:["NeurIPS 2023","트리 탐색","BFS/DFS"],link:"https://arxiv.org/abs/2305.10601",col:7,row:7},

  {id:"phi1",year:2023,title:"Phi-1: Textbooks Are All You Need",authors:"Gunasekar et al. (Microsoft Research)",short:"Phi-1",cat:"scale",
   stats:{architecture:55,reasoning:70,alignment:30,agents:20,efficiency:88,scalability:60},
   summary:"교과서 품질 데이터 1.3B 토큰으로 1.3B 파라미터 모델 학습. 코딩에서 GPT-4에 근접하는 성능 달성.",
   significance:"'데이터 품질 > 데이터 양' 패러다임 전환. 소형 고성능 모델(SLM) 연구 붐의 촉발점.",
   impact:"Phi-2, Phi-3 시리즈로 이어짐. Apple Intelligence, 온디바이스 AI 연구의 이론적 근거. 합성 데이터 학습 트렌드의 시작.",
   reception:"arXiv 2023. 파라미터 수 대비 성능으로 즉각 화제. 이후 Phi 시리즈가 소형 LLM 벤치마크 상위권 점령.",
   tags:["arXiv 2023","교과서 데이터","SLM"],link:"https://arxiv.org/abs/2306.11644",col:6,row:7},

  {id:"llama2",year:2023,title:"LLaMA 2: Open Foundation and Fine-Tuned Chat Models",authors:"Touvron et al. (Meta AI)",short:"LLaMA 2",cat:"align",
   stats:{architecture:78,reasoning:65,alignment:82,agents:45,efficiency:78,scalability:75},
   summary:"LLaMA 1의 후속으로 RLHF 기반 챗봇 파인튜닝 포함. Ghost Attention으로 장문 대화 일관성 유지.",
   significance:"안전성 분석 방법론과 훈련 세부 사항 공개로 오픈소스 커뮤니티 연구 촉진. 상업적 사용 허가.",
   impact:"Code LLaMA, 한국어 LLM(EEVE, EXAONE 등) 다수 탄생. Mistral, Mixtral의 직접 비교 기준.",
   reception:"HuggingFace 다운로드 폭주. '오픈소스 ChatGPT'로 불리며 AI 민주화의 상징이 됨.",
   tags:["arXiv 2023","RLHF 오픈소스","Ghost Attention"],link:"https://arxiv.org/abs/2307.09288",col:4,row:8},

  {id:"qlora",year:2023,title:"QLoRA: Efficient Finetuning of Quantized LLMs",authors:"Dettmers et al. (UW / Hugging Face)",short:"QLoRA",cat:"foundation",
   stats:{architecture:70,reasoning:30,alignment:40,agents:20,efficiency:98,scalability:65},
   summary:"4비트 양자화 기반 모델에 LoRA를 적용해 단일 GPU에서 65B 모델을 파인튜닝 가능하게 함. NF4 양자화 제안.",
   significance:"LLM 파인튜닝 접근성의 민주화. A100 수십 장이 필요하던 작업을 RTX 3090 한 장으로 가능하게 함.",
   impact:"bitsandbytes 라이브러리의 핵심 기반. 거의 모든 오픈소스 파인튜닝 튜토리얼에서 QLoRA가 기본 설정으로 사용됨.",
   reception:"NeurIPS 2023 Spotlight. 오픈소스 커뮤니티에서 LoRA 이후 가장 빠르게 채택된 파인튜닝 기법.",
   tags:["NeurIPS 2023 Spotlight","4비트","단일 GPU"],link:"https://arxiv.org/abs/2305.14314",col:2,row:8},

  {id:"selfrefine",year:2023,title:"Self-Refine: Iterative Refinement with Self-Feedback",authors:"Madaan et al. (CMU / Allen AI)",short:"Self-Refine",cat:"reasoning",
   stats:{architecture:15,reasoning:88,alignment:40,agents:65,efficiency:45,scalability:35},
   summary:"LLM이 자신의 출력에 피드백을 생성하고 이를 바탕으로 반복적으로 출력을 개선하는 Self-Refine 프레임워크.",
   significance:"외부 피드백 없는 LLM 자기 개선의 가능성 실증. '자기 교정' 연구의 기준 논문.",
   impact:"코딩 에이전트의 자동 디버깅 루프에 활용. Constitutional AI의 자기 비판 메커니즘과 유사한 방향으로 발전.",
   reception:"NeurIPS 2023. '단순하지만 일관된 개선 효과'로 실용적 기법으로 평가.",
   tags:["NeurIPS 2023","자기 피드백","반복 개선"],link:"https://arxiv.org/abs/2303.17651",col:8,row:7},

  {id:"voyager",year:2023,title:"Voyager: An Open-Ended Embodied Agent with LLMs",authors:"Wang et al. (NVIDIA / UT Austin)",short:"Voyager",cat:"agent",
   stats:{architecture:35,reasoning:70,alignment:30,agents:94,efficiency:50,scalability:55},
   summary:"마인크래프트에서 GPT-4 기반 에이전트가 스킬 라이브러리를 자동 구축하며 탐색·학습·발전하는 연속적 학습 에이전트.",
   significance:"LLM 에이전트의 지속적 자기 개선과 기술 누적 가능성 실증. 화신 에이전트 분야의 기준 논문.",
   impact:"게임 AI, 로봇공학에서 '자동 스킬 라이브러리 구축' 개념 채택. 코딩 에이전트의 함수 라이브러리 자동 생성 메커니즘에 영향.",
   reception:"NeurIPS 2023. '마인크래프트를 가장 잘하는 AI'로 미디어 주목. 화신 에이전트 분야 최다 인용 논문 중 하나.",
   tags:["NeurIPS 2023","마인크래프트","연속 학습"],link:"https://arxiv.org/abs/2305.16291",col:1,row:8},

  {id:"opro",year:2023,title:"Large Language Models as Optimizers (OPRO)",authors:"Yang et al. (Google DeepMind)",short:"OPRO",cat:"reasoning",
   stats:{architecture:20,reasoning:85,alignment:30,agents:55,efficiency:60,scalability:40},
   summary:"LLM 자체를 최적화기로 사용해 자연어 프롬프트를 반복적으로 개선하는 OPRO 프레임워크.",
   significance:"프롬프트 자동 최적화 분야 개척. '프롬프트를 인간이 수동으로 작성할 필요가 없다'는 방향성 제시.",
   impact:"DSPy 등 프롬프트 최적화 도구의 이론적 기반. 자동 프롬프트 엔지니어링(APE) 연구의 원류.",
   reception:"ICLR 2024. 'LLM을 최적화기로 쓰는' 메타 학습 방향이 독창적이라는 평가.",
   tags:["ICLR 2024","프롬프트 최적화","메타 학습"],link:"https://arxiv.org/abs/2309.03409",col:9,row:7},

  {id:"dpo",year:2023,title:"Direct Preference Optimization (DPO)",authors:"Rafailov et al. (Stanford)",short:"DPO",cat:"align",
   stats:{architecture:25,reasoning:45,alignment:95,agents:30,efficiency:85,scalability:60},
   summary:"보상 모델과 PPO 없이 선호 데이터로 직접 LLM을 파인튜닝. RLHF의 강화학습 과정을 단순한 분류 문제로 변환.",
   significance:"'정렬을 위해 강화학습이 필요한가?'라는 근본 질문에 No를 제시. 구현 단순성과 안정성으로 빠르게 업계 표준.",
   impact:"Mistral, LLaMA 2 파인튜닝, Zephyr 등 오픈소스 정렬 모델의 기본 기법. SimPO, IPO, KTO 등 DPO 개선 연구의 원류.",
   reception:"NeurIPS 2023 Oral. '가장 우아한 정렬 논문'으로 평가. 1년 만에 오픈소스 LLM 정렬의 사실상 표준이 됨.",
   tags:["NeurIPS 2023 Oral","직접 선호 최적화","업계 표준"],link:"https://arxiv.org/abs/2305.18290",col:5,row:8},

  {id:"mistral7b",year:2023,title:"Mistral 7B",authors:"Jiang et al. (Mistral AI)",short:"Mistral 7B",cat:"foundation",
   stats:{architecture:82,reasoning:65,alignment:50,agents:35,efficiency:90,scalability:68},
   summary:"GQA(Grouped Query Attention)와 SWA(Sliding Window Attention)로 7B가 LLaMA 2 13B를 능가. 빠른 추론·긴 문맥 처리.",
   significance:"소형 고성능 모델의 가능성 입증. 엣지 배포 및 비용 효율적 LLM 시대를 여는 데 기여.",
   impact:"Mixtral MoE의 직접 전신. Mistral AI가 유럽 LLM 생태계의 중심으로 부상하는 계기.",
   reception:"완전 공개 가중치와 빠른 추론 속도로 즉각 채택. 'LLaMA 2 킬러'로 불림.",
   tags:["arXiv 2023","GQA","SWA","소형 고성능"],link:"https://arxiv.org/abs/2310.06825",col:3,row:8},

  {id:"mixoe",year:2023,title:"Mixtral of Experts",authors:"Jiang et al. (Mistral AI)",short:"Mixtral MoE",cat:"foundation",
   stats:{architecture:88,reasoning:75,alignment:50,agents:45,efficiency:92,scalability:85},
   summary:"스파스 MoE 아키텍처로 56B 파라미터 중 12.9B만 활성화. GPT-3.5 수준 성능을 훨씬 낮은 연산으로 달성.",
   significance:"MoE가 대형 언어 모델의 주류 아키텍처로 자리 잡는 계기. 효율적 오픈소스 LLM의 새 기준.",
   impact:"Mixtral 8x22B, DeepSeek-MoE, Grok-1 등 MoE 기반 오픈소스 모델 출시 촉발. Gemini 1.5 MoE 설계에 간접 영향.",
   reception:"오픈소스 공개 직후 LLM 리더보드 상위 등극. 'GPT-4에 가장 가까운 오픈소스 모델'로 평가.",
   tags:["arXiv 2023","스파스 MoE","전문가 라우팅"],link:"https://arxiv.org/abs/2401.04088",col:3,row:9},

  {id:"claude3",year:2024,title:"Claude 3 Model Card",authors:"Anthropic",short:"Claude 3",cat:"foundation",
   stats:{architecture:88,reasoning:87,alignment:95,agents:70,efficiency:75,scalability:85},
   summary:"Claude 3 Haiku·Sonnet·Opus 모델의 역량, 안전성 평가, 한계를 체계적으로 기술. GPT-4 수준 또는 그 이상 성능.",
   significance:"모델 카드를 통한 투명한 AI 공개의 산업 표준 강화. Constitutional AI의 상용 성숙 버전.",
   impact:"Claude 3 Opus가 MMLU, HumanEval 등에서 GPT-4 초과. 기업용 AI 시장에서 OpenAI의 강력한 경쟁자로 등장.",
   reception:"발표 직후 GPT-4 대비 성능 우위로 AI 커뮤니티에서 큰 주목. Anthropic의 상업적 성공과 연구 품질을 동시에 인정.",
   tags:["2024","HHH 정렬","모델 패밀리"],link:"https://www-cdn.anthropic.com/de8ba9b01c9ab7cbabf5c33b80b7bbc618857627/Model_Card_Claude_3.pdf",col:5,row:9},

  {id:"gemini15",year:2024,title:"Gemini 1.5: Unlocking Multimodal Understanding",authors:"Google DeepMind",short:"Gemini 1.5",cat:"multimodal",
   stats:{architecture:90,reasoning:85,alignment:70,agents:65,efficiency:80,scalability:92},
   summary:"100만 토큰 컨텍스트 윈도우와 멀티모달(텍스트·이미지·오디오·비디오) 처리를 지원하는 MoE 기반 모델.",
   significance:"초장문 컨텍스트 처리의 실용화. '문서 전체를 읽는 AI'의 시작. 멀티모달 통합 LLM의 새로운 기준점.",
   impact:"긴 PDF 분석, 전체 코드베이스 이해, 장시간 영상 분석 등 새로운 응용 영역 개척. 컨텍스트 윈도우 경쟁 촉발.",
   reception:"1M 토큰 컨텍스트 시연이 큰 화제. '바늘 찾기(Needle-in-a-Haystack)' 벤치마크에서 압도적 성능으로 주목.",
   tags:["arXiv 2024","1M 컨텍스트","MoE"],link:"https://arxiv.org/abs/2403.05530",col:4,row:9},

  {id:"testtime",year:2024,title:"Scaling LLM Test-Time Compute Optimally",authors:"Snell et al. (UC Berkeley)",short:"Test-Time Compute",cat:"reasoning",
   stats:{architecture:30,reasoning:93,alignment:25,agents:55,efficiency:70,scalability:80},
   summary:"추론 시(Test-Time) 연산을 늘리는 것이 모델 크기 증가만큼 효과적임을 분석. 최적 Test-Time Compute 배분 전략 제시.",
   significance:"o1·R1 계열 '느린 사고' 모델의 이론적 근거. 훈련 스케일링에서 추론 스케일링으로의 패러다임 전환.",
   impact:"OpenAI o1, DeepSeek-R1 등 추론 강화 모델 설계의 이론적 기반. 'Think more, not bigger' 패러다임 정착.",
   reception:"arXiv 2024. o1 발표 직후 함께 주목받으며 '추론 스케일링 법칙'을 대중화.",
   tags:["arXiv 2024","추론 스케일링","Test-Time"],link:"https://arxiv.org/abs/2408.03314",col:8,row:9},

  {id:"deepseekr1",year:2024,title:"DeepSeek-R1: Incentivizing Reasoning via RL",authors:"DeepSeek AI",short:"DeepSeek-R1",cat:"reasoning",
   stats:{architecture:75,reasoning:97,alignment:55,agents:65,efficiency:80,scalability:85},
   summary:"순수 강화학습(GRPO)만으로 추론 능력을 발전시킨 DeepSeek-R1. 수학·코딩에서 o1에 근접. 전체 가중치 오픈소스 공개.",
   significance:"중국 AI 기술력을 세계에 알린 논문. RL 기반 추론 향상의 새 패러다임. 오픈소스 공개로 추론 모델 연구 가속화.",
   impact:"DeepSeek-R1-Distill 시리즈로 소형 추론 모델 탄생. Qwen, Llama 기반 커뮤니티 distillation 붐.",
   reception:"2025년 1월 공개 직후 폭발적 반응. 'o1에 필적하는 첫 오픈소스 추론 모델'. Nvidia 주가 급락의 원인으로 지목.",
   tags:["arXiv 2025","GRPO","오픈소스 o1급"],link:"https://arxiv.org/abs/2501.12948",col:7,row:9},

  {id:"agi",year:2025,title:"자율 에이전트 & AGI 시대",authors:"현재진행형",short:"AGI / Agents",cat:"agent",
   stats:{architecture:80,reasoning:90,alignment:85,agents:98,efficiency:75,scalability:92},
   summary:"멀티 에이전트 협업, 장기 계획, 실세계 도구 사용, 자기 개선이 융합되는 현재진행형 연구 방향.",
   significance:"40편의 논문이 수렴하는 최종 지점. 단일 모델에서 에이전트 네트워크로의 전환.",
   impact:"소프트웨어 엔지니어링, 과학 연구, 창작 등 지식 노동 전반에 영향. AI 거버넌스·안전 연구의 최전선.",
   reception:"현재 진행 중. 업계·학계·정책 모두에서 가장 집중적으로 논의되는 주제.",
   tags:["2025+","멀티 에이전트","AGI 방향"],link:"",col:5,row:10},
];
