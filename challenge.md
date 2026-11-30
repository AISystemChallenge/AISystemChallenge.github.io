---
title:
feature_text: |
  <!--# Samsung AI System Challenge 2026-->
feature_image: "/assets/logos/banner_AISC2026_20.png"
excerpt:
---

### 참가 등록
* ##### Samsung AI System Challenge에 참가하시려면, Submission을 클릭하여 참가 신청서를 작성해주시기 바랍니다.
  ※ 참가 접수는 운영 상황에 따라 조기 마감될 수 있습니다.
  * <a href="https://flat-river-ab49.samsung-aisc.workers.dev/form/register">Submission 페이지로 이동</a>
<hr>

### 참가 자격
* ##### 2026년 12월 1일 기준 국내 대학에 재학 중인 대학생 및 대학원생 (만 14세 이상)
  ※ 수상은 아래 조건을 충족해야 합니다. (‘26년 12월 1일 기준)
  * 학적 상태가 재학 상태이어야 하고, 졸업유예생은 참여 불가.
  * 산업체, 연구소 등에 재직 중인 사람은 수상 불가 (학술 연수중인 사람, 산업체·정부출연연구소 소속 학생연구원 포함).
  * 최종 수상 후보 팀은 재학증명서 또는 대체인증서류 제출 필수.
* ##### 개인 또는 팀으로 참여 가능하며, 팀당 최대 3명까지 구성.
  ※ 개인/팀은 1개 결과물만 제출 가능 (동일인이 개인 또는 복수팀에 중복하여 참여 불가).
<hr>

### 대회 운영
* 본 대회는 각 팀이 제출한 AI Serving Framework 소스코드를 기반으로, 사무국에서 지정한 벤치마크 환경에서 추론 처리량(QPS)을 극대화하는 것을 목표로 합니다.

* **1. 1차 성능 평가**
  * 평가 기준: 사무국에서 정한 SLO와 Baseline 대비 95% 이상의 정확도를 모두 충족한 경우에 한하여 유효한 평가 결과로 인정
  * 순위 산정: 유효한 평가 결과를 대상으로 QPS가 높은 순서대로 리더보드 순위 산정
  * 리더보드 운영: 2026년 12월 10일부터 평가 결과 공개 및 주기적 업데이트
  * 기록 반영: 동일한 팀이 소스코드를 여러 차례 제출한 경우, 유효한 평가 결과 중 가장 높은 QPS를 해당 팀의 기록으로 반영
  * 제출 제한: 팀당 1일 최대 1회 소스코드 제출 가능

※ 대회 평가규칙 및 제약사항에 대한 자세한 내용은 <a href="https://aisystemchallenge.github.io/Rules/">Rules</a>를 참고해 주시기 바랍니다.

* **2. 2차 발표 평가**
  * ① 평가 대상 선정
    * 선정 기준: 1차 평가 결과를 바탕으로 사무국에서 평가 결과의 유효성 및 대회 규칙 준수 여부를 검증하고, 이상이 없는 팀 중 QPS가 높은 순서대로 선정
    * 선정 대상: 상위 8개 팀
  * ② 오프라인 발표
    * 일자: 2027년 1월 17일(일)
    * 장소: 컴퓨터시스템 소사이어티 동계학술대회 (평창 모나용평)
    * 제출물: 최적화 기법 및 구현 내용, 성능 개선 결과 등을 포함한 발표 자료 (양식 자율)

    ※ 발표 일정 및 제출물에 대한 세부 사항은 선정된 팀에 별도 안내할 예정입니다.

* **3. 최종 순위 결정**
  * 1차 성능 평가(QPS)와 2차 발표 평가(기술적 우수성, 구현 완성도 등)의 점수를 종합하여 최종 순위 결정
<hr>

### 성능 평가 가이드
  * 모든 참가팀은 <a href="https://aisystemchallenge.github.io/submission/">Submission</a>에서 참가 등록을 해야 합니다. (최초 1회)
  * Private repository의 main branch에 push된 latest commit을 기준으로 <a href="https://aisystemchallenge.github.io/leaderboard/">Leaderboard</a>에 주기적으로 채점 결과가 반영됩니다.
  * Leaderboard 제출은 1일 1회까지 한정됩니다. 1회를 초과하는 경우 채점이 진행되지 않으며 에러 발생도 채점 횟수에 포함됩니다. Main branch에 commit을 push 하면 자동으로 제출로 간주됩니다.
  * Leaderboard의 제출 횟수는 0시(KST)를 기준으로 초기화됩니다.
  * 최종 평가는 대회 종료 일시인 2027년 1월 2일(토) 23:59:59 이전의 제출 결과 중 가장 높은 기록을 기준으로 진행됩니다.
<hr>

### Registration
* ##### To participate in the Samsung AI System Challenge, please click Submission and complete the registration form.
  ※ Registration may close early depending on operational circumstances.
  * <a href="https://flat-river-ab49.samsung-aisc.workers.dev/form/register">Go to the Submission Page</a>
<hr>

### Eligibility
* ##### Undergraduate and graduate students currently enrolled at universities in South Korea as of December 1, 2026 (aged 14 or older)
  ※ To be eligible for an award, participants must meet the following requirements (as of Dec. 1, 2026).
  * Must be currently enrolled; students on graduation deferment are not eligible to participate.
  * Those currently employed by an industry or research institute are not eligible for awards (including those on academic training and student researchers affiliated with industry or government-funded research institutes).
  * Finalist teams must submit proof of enrollment or alternative certification documents.
* ##### Individual participation or teams of up to three members are allowed.
  ※ Individuals/teams may submit only one entry (the same person cannot participate individually or as a member of multiple teams).
<hr>

### Competition Evaluation
* The competition aims to maximize inference throughput (QPS) in the benchmark environment designated by the organizers, using the AI Serving Framework source code submitted by each team.

* **1. Stage 1 Performance Evaluation**
  * Evaluation Criteria: Only results that meet both the SLO requirements set by the organizers and an accuracy level of at least 95% relative to the Baseline will be considered valid.
  * Ranking: Valid evaluation results will be ranked on the Leaderboard in descending order of QPS.
  * Leaderboard Operation: Evaluation results will be published starting December 10, 2026, and updated periodically.
  * Record Selection: If a team submits its source code multiple times, its highest QPS among valid evaluation results will be used as the team's record.
  * Submission Limit: Each team may submit its source code at most once per day.

※ For detailed competition evaluation rules and restrictions, please refer to <a href="https://aisystemchallenge.github.io/Rules/">Rules</a>.

* **2. Stage 2 Presentation Evaluation**
  * ① Selection of Teams for Evaluation
    * Selection Criteria: Based on the Stage 1 evaluation results, the organizers will verify the validity of the results and compliance with competition rules, then select teams in descending order of QPS from among those that pass verification.
    * Teams Selected: Top eight teams
  * ② Offline Presentations
    * Date: January 17, 2027 (Sun)
    * Location: Winter Conference of the Computer Systems Society (Mona Yongpyong, Pyeongchang)
    * Submission Materials: Presentation materials covering optimization techniques, implementation details, performance improvements, etc. (no prescribed format)

    ※ Details regarding the presentation schedule and submission materials will be provided separately to the selected teams.

* **3. Final Ranking**
  * Final rankings will be determined by combining the scores from the Stage 1 Performance Evaluation (QPS) and the Stage 2 Presentation Evaluation (technical excellence, implementation completeness, etc.).
<hr>

### Evaluation Submission Guidelines
  * All participating teams must register through the <a href="https://aisystemchallenge.github.io/submission/">Submission</a> page. (Registration is required only once.)
  * Leaderboard results are periodically updated based on the latest commit pushed to the main branch of the private repository. Results are available on the <a href="https://aisystemchallenge.github.io/leaderboard/">Leaderboard</a>.
  * Leaderboard submissions are limited to once per day. Submissions exceeding this limit will not be evaluated, and errors also count toward the submission limit. Pushing a commit to the main branch is automatically considered a submission.
  * The Leaderboard submission count resets daily at 00:00 KST.
  * The final evaluation will be based on the best result among submissions made before the competition ends at 23:59:59 KST on January 2, 2027 (Sat).
