import type { AllSiteLocale } from './extended-site-i18n';

export type MelivraProductCopy = {
  seoTitle: string;
  seoDescription: string;
  landingSubtitle: string;
  body: string;
  faqTitle: string;
  faq: Array<{ question: string; answer: string }>;
};

const copy: Record<AllSiteLocale, MelivraProductCopy> = {
  "en": {
    "seoTitle": "Melivra - Offline Music Player",
    "seoDescription": "Melivra is an offline MP3 and FLAC music player with no ads or subscription. Folders, EQ, canon and mashup playback, plus optional AI transcription and translation.",
    "landingSubtitle": "Offline Music Player",
    "body": "Melivra is an offline music player for audio files you own, with no ads and no subscription. Organize MP3, FLAC, WAV, ALAC, AIFF, M4A, and OGG files in one local library and browse by album, artist, composer, genre, or folder.\n\nThere is no streaming service or cloud music-library sync. Your library and listening history stay managed on your device during normal playback.\n\n## Key features\n\n- Integrated search, list and album-grid views, and large local library browsing\n- Resume playback, bookmarks, A-B repeat, and playback speed for long tracks and audiobooks, plus lyrics embedded in audio files or stored locally\n- Built-in EQ presets and manual bands, embedded ReplayGain, and gapless playback\n- Harmony: hear the current song layered over itself a few bars later as a canon, or play it together with another queued song as a mashup in matching tempo and key\n- Playlist management with M3U/M3U8 import and export\n- Manual backup and restore of complete app data and listening history\n- Basic all-time summary of plays, listening time, and unique tracks\n- User-approved AI transcription and translation with TXT, SRT, LRC, and JSON export\n\nOnly audio you select and approve for AI transcription or translation is uploaded for server processing.\n\nSome advanced listening tools are available through a one-time Melivra Pro purchase. AI Credits are consumable purchases sold separately and are not included in Pro.",
    "faqTitle": "Frequently asked questions",
    "faq": [
      {
        "question": "Does Melivra have ads or a subscription?",
        "answer": "No. Melivra has no ads and no subscription. Some advanced listening tools come with a one-time Melivra Pro purchase, and AI Credits are consumable purchases sold separately."
      },
      {
        "question": "What are canons and mashups?",
        "answer": "They are two ways to listen with Harmony. A canon plays the current song layered over itself a few bars later. A mashup plays it together with another song from your queue, matched in tempo and key."
      },
      {
        "question": "Are my music files uploaded to a server?",
        "answer": "Not during normal playback. Only audio you explicitly select and approve for AI transcription or translation is uploaded for that processing."
      },
      {
        "question": "How do AI transcription and translation work?",
        "answer": "After you approve selected audio, separately purchased AI Credits can be used for transcription or translation. Saved results can be exported as TXT, SRT, LRC, or JSON. Melivra Pro does not include AI Credits."
      }
    ]
  },
  "ko": {
    "seoTitle": "Melivra - 오프라인 음악 플레이어",
    "seoDescription": "Melivra는 광고도 구독도 없는 MP3·FLAC 오프라인 음악 플레이어예요. 폴더, EQ, 캐논·매시업 재생을 지원하고, AI 음성 전사·번역은 선택 기능이에요.",
    "landingSubtitle": "오프라인 음악 플레이어",
    "body": "광고도 구독도 없이, 내가 가진 음악 파일을 듣는 오프라인 플레이어예요. MP3, FLAC, WAV, ALAC, AIFF, M4A, OGG 파일을 하나의 로컬 라이브러리로 정리하고 앨범, 아티스트, 작곡가, 장르, 폴더 기준으로 탐색할 수 있어요.\n\n스트리밍 서비스나 클라우드 음악 라이브러리 동기화 없이 사용해요. 일반 재생 중에는 음악 라이브러리와 감상 기록을 기기 안에서 관리해요.\n\n## 주요 기능\n\n- 통합 검색, 목록·앨범 그리드 보기, 대용량 로컬 라이브러리 탐색\n- 오디오북과 긴 트랙에도 유용한 이어듣기, 북마크, A-B 반복, 재생 속도 조절, 기기 내 가사 표시\n- 기본 EQ 프리셋과 수동 밴드, 파일에 저장된 ReplayGain 적용, 갭리스 재생\n- 하모니: 지금 듣는 곡을 몇 마디 늦게 겹쳐 듣는 캐논, 대기열의 다른 곡과 템포·키를 맞춰 함께 듣는 매시업\n- 플레이리스트 관리와 M3U/M3U8 가져오기·내보내기\n- 전체 앱 데이터와 감상 기록 수동 백업·복원\n- 전체 기간 재생 횟수·감상 시간·서로 다른 곡 수 기본 요약\n- 사용자가 승인한 오디오의 AI 음성 전사·번역 및 TXT, SRT, LRC, JSON 내보내기\n\nAI 음성 전사나 번역은 직접 선택하고 승인한 오디오만 서버에 업로드해 처리해요.\n\n일부 고급 감상 기능은 일회성 Melivra Pro 구매로 이용할 수 있어요. AI 크레딧은 별도 소모성 상품이며 Pro에 포함되지 않아요.",
    "faqTitle": "자주 묻는 질문",
    "faq": [
      {
        "question": "광고나 구독이 있나요?",
        "answer": "아니요, 광고도 구독도 없어요. 일부 고급 감상 기능은 한 번 구매하는 Melivra Pro로 이용할 수 있고, AI 크레딧은 별도로 구매하는 소모성 상품이에요."
      },
      {
        "question": "캐논·매시업은 무엇인가요?",
        "answer": "하모니에서 곡을 겹쳐 듣는 두 가지 방법이에요. 캐논은 지금 듣는 곡을 몇 마디 늦게 한 번 더 겹쳐 재생하고, 매시업은 대기열의 다른 곡과 템포·키를 맞춰 함께 재생해요."
      },
      {
        "question": "음악 파일을 서버로 업로드하나요?",
        "answer": "일반 재생 중에는 업로드하지 않아요. AI 음성 전사 또는 번역을 위해 사용자가 직접 선택하고 승인한 오디오만 해당 처리에 업로드해요."
      },
      {
        "question": "AI 음성 전사와 번역은 어떻게 사용하나요?",
        "answer": "선택한 오디오의 처리를 승인한 뒤 별도로 구매한 AI 크레딧을 사용해 전사하거나 번역할 수 있어요. 저장된 결과는 TXT, SRT, LRC, JSON으로 내보낼 수 있고, Melivra Pro에는 AI 크레딧이 포함되지 않아요."
      }
    ]
  },
  "ja": {
    "seoTitle": "Melivra - オフライン音楽プレーヤー",
    "seoDescription": "Melivraは広告もサブスクもない、MP3・FLAC対応のオフライン音楽プレーヤーです。フォルダ再生、EQ、カノンやマッシュアップ再生に対応し、AI文字起こし・翻訳も任意で使えます。",
    "landingSubtitle": "オフライン音楽プレーヤー",
    "body": "Melivraは、広告もサブスクもなしで、自分で所有している音楽ファイルを楽しめるオフライン音楽プレーヤーです。MP3、FLAC、WAV、ALAC、AIFF、M4A、OGGを1つのローカルライブラリにまとめ、アルバム、アーティスト、作曲家、ジャンル、フォルダ別に探せます。\n\nストリーミングサービスやクラウド音楽ライブラリ同期はありません。通常の再生では、音楽ライブラリと再生履歴を端末内で管理します。\n\n## 主な機能\n\n- 統合検索、リスト表示・アルバムグリッド表示、大規模なローカルライブラリの閲覧\n- 続きから再生、ブックマーク、A-Bリピート、再生速度調整（オーディオブックや長時間の音声にも便利）、端末内の歌詞表示\n- 内蔵EQプリセットと手動バンド調整、ファイル内ReplayGainの適用、ギャップレス再生\n- ハーモニー：再生中の曲を数小節遅らせて重ねるカノン、キューの別の曲とテンポとキーを合わせて同時に流すマッシュアップ\n- プレイリスト管理、M3U/M3U8のインポート・エクスポート\n- アプリ全体のデータと再生履歴の手動バックアップ・復元\n- 累計再生回数、再生時間、重複を除いた再生曲数の基本サマリー\n- ユーザーが承認した音声のAI文字起こし・翻訳とTXT、SRT、LRC、JSON書き出し\n\nAI文字起こし・翻訳では、自分で選択して承認した音声だけをサーバーへアップロードして処理します。\n\n一部の高度な再生機能は買い切りのMelivra Proで利用できます。AIクレジットは別売りの消費型アイテムで、Proには含まれません。",
    "faqTitle": "よくある質問",
    "faq": [
      {
        "question": "広告やサブスクはありますか？",
        "answer": "いいえ、広告もサブスクもありません。一部の高度な再生機能は買い切りのMelivra Proで利用できます。AIクレジットは別売りの消費型アイテムです。"
      },
      {
        "question": "カノンとマッシュアップとは何ですか？",
        "answer": "どちらもハーモニーで曲を重ねて聴く方法です。カノンは、再生中の曲を数小節遅らせて同じ曲に重ねて再生します。マッシュアップは、キューの別の曲とテンポとキーを合わせて同時に再生します。"
      },
      {
        "question": "音楽ファイルはサーバーへアップロードされますか？",
        "answer": "通常の再生ではアップロードされません。AI文字起こしまたは翻訳のためにユーザーが選択して承認した音声だけが、その処理のためにアップロードされます。"
      },
      {
        "question": "AI文字起こし・翻訳はどのように使いますか？",
        "answer": "選択した音声の処理を承認したあと、別途購入したAIクレジットを使って文字起こしや翻訳を行えます。保存した結果はTXT、SRT、LRC、JSONで書き出せます。Melivra ProにAIクレジットは含まれません。"
      }
    ]
  },
  "zh-Hans": {
    "seoTitle": "Melivra - 离线音乐播放器",
    "seoDescription": "Melivra 是没有广告、无需订阅的离线音乐播放器，支持 MP3、FLAC、文件夹播放与 EQ，还能以卡农或混搭方式听歌，并可选用 AI 音频转文字与翻译。",
    "landingSubtitle": "离线音乐播放器",
    "body": "Melivra 是一款面向自有音频文件的离线音乐播放器，没有广告，也无需订阅。可将 MP3、FLAC、WAV、ALAC、AIFF、M4A 和 OGG 整理到一个本地音乐库中，并按专辑、艺人、作曲家、流派或文件夹浏览。\n\nMelivra 不提供流媒体服务或云端音乐库同步。普通播放时，音乐库和收听记录都在设备上管理。\n\n## 主要功能\n\n- 综合搜索、列表与专辑网格视图，流畅浏览大型本地音乐库\n- 续播、书签、A-B 循环和播放速度调节，也适合有声书和长音频，并支持本地歌词\n- 内置 EQ 预设与手动频段调节、读取文件中的 ReplayGain、无缝播放\n- 和声：将正在播放的歌曲延后几小节叠加播放，形成卡农；或与队列中的另一首歌对齐速度和调性，以混搭方式同时播放\n- 播放列表管理，以及 M3U/M3U8 导入与导出\n- 手动备份和恢复完整应用数据与收听记录\n- 提供累计播放次数、收听时长和已播放的不同曲目数\n- 对用户明确批准的音频进行 AI 音频转文字与翻译，并支持导出 TXT、SRT、LRC、JSON\n\n只有你主动选择并确认用于 AI 音频转文字或翻译的音频，才会上传到服务器处理。\n\n部分高级聆听功能可通过一次性购买 Melivra Pro 解锁。AI 积分是另售的消耗型商品，不包含在 Pro 中。",
    "faqTitle": "常见问题",
    "faq": [
      {
        "question": "Melivra 有广告或订阅吗？",
        "answer": "没有广告，也无需订阅。部分高级聆听功能可通过一次性购买 Melivra Pro 解锁，AI 积分则是另售的消耗型商品。"
      },
      {
        "question": "卡农和混搭是什么？",
        "answer": "它们是“和声”功能的两种叠加聆听方式。卡农会将正在播放的歌曲延后几小节，与原曲叠加播放；混搭会将它与队列中的另一首歌对齐速度和调性，同时播放。"
      },
      {
        "question": "音乐文件会上传到服务器吗？",
        "answer": "普通播放不会上传。只有你为 AI 音频转文字或翻译主动选择并确认的音频才会上传用于对应处理。"
      },
      {
        "question": "如何使用 AI 音频转文字和翻译？",
        "answer": "确认所选音频的处理后，可使用单独购买的 AI 积分进行音频转文字或翻译。保存的结果可导出为 TXT、SRT、LRC 或 JSON。Melivra Pro 不包含 AI 积分。"
      }
    ]
  },
  "zh-Hant": {
    "seoTitle": "Melivra - 離線音樂播放器",
    "seoDescription": "Melivra 是沒有廣告、無需訂閱的離線音樂播放器，支援 MP3、FLAC、資料夾播放與 EQ，還能以卡農或混搭方式聽歌，並可選用 AI 音訊轉文字與翻譯。",
    "landingSubtitle": "離線音樂播放器",
    "body": "Melivra 是為你自己擁有的音訊檔案打造的離線音樂播放器，沒有廣告，也無需訂閱。可將 MP3、FLAC、WAV、ALAC、AIFF、M4A 與 OGG 整理到同一個本機音樂庫，並依專輯、藝人、作曲家、類型或資料夾瀏覽。\n\nMelivra 不提供串流服務或雲端音樂庫同步。一般播放時，音樂庫與聆聽紀錄都在裝置上管理。\n\n## 主要功能\n\n- 整合搜尋、列表與專輯網格檢視，順暢瀏覽大型本機音樂庫\n- 續播、書籤、A-B 循環與播放速度調整，也適合有聲書和長音訊，並支援裝置內歌詞\n- 內建 EQ 預設與手動頻段調整、讀取檔案內 ReplayGain、無縫播放\n- 和聲：將正在播放的歌曲延後幾小節疊加播放，形成卡農；或與佇列中的另一首歌對齊速度和調性，以混搭方式同時播放\n- 播放清單管理，以及 M3U/M3U8 匯入與匯出\n- 手動備份與還原完整 App 資料和聆聽紀錄\n- 提供累計播放次數、聆聽時間與播放過的不同曲目數\n- 對使用者明確核准的音訊進行 AI 音訊轉文字與翻譯，並可匯出 TXT、SRT、LRC、JSON\n\n只有你主動選取並核准用於 AI 音訊轉文字或翻譯的音訊，才會上傳到伺服器處理。\n\n部分進階聆聽功能可透過一次性購買 Melivra Pro 解鎖。AI 點數是另售的消耗型商品，不包含在 Pro 中。",
    "faqTitle": "常見問題",
    "faq": [
      {
        "question": "Melivra 有廣告或訂閱嗎？",
        "answer": "沒有廣告，也無需訂閱。部分進階聆聽功能可透過一次性購買 Melivra Pro 解鎖，AI 點數則是另售的消耗型商品。"
      },
      {
        "question": "卡農和混搭是什麼？",
        "answer": "它們是「和聲」功能的兩種疊加聆聽方式。卡農會將正在播放的歌曲延後幾小節，與原曲疊加播放；混搭會將它與佇列中的另一首歌對齊速度和調性，同時播放。"
      },
      {
        "question": "音樂檔案會上傳到伺服器嗎？",
        "answer": "一般播放不會上傳。只有你為 AI 音訊轉文字或翻譯主動選取並核准的音訊才會上傳以進行對應處理。"
      },
      {
        "question": "如何使用 AI 音訊轉文字與翻譯？",
        "answer": "核准所選音訊的處理後，可使用另外購買的 AI 點數進行音訊轉文字或翻譯。儲存的結果可匯出為 TXT、SRT、LRC 或 JSON。Melivra Pro 不包含 AI 點數。"
      }
    ]
  },
  "pt-BR": {
    "seoTitle": "Melivra - Player de música offline",
    "seoDescription": "Melivra é um player offline de MP3 e FLAC sem anúncios nem assinatura, com pastas, EQ, músicas em cânone e mashup, além de transcrição e tradução opcionais por IA.",
    "landingSubtitle": "Player de música offline",
    "body": "Melivra é um player de música offline para os arquivos de áudio que você possui, sem anúncios nem assinatura. Organize MP3, FLAC, WAV, ALAC, AIFF, M4A e OGG em uma única biblioteca local e navegue por álbum, artista, compositor, gênero ou pasta.\n\nO Melivra não oferece streaming nem sincronização da biblioteca musical na nuvem. Durante a reprodução normal, a biblioteca e o histórico de audição são gerenciados no dispositivo.\n\n## Principais recursos\n\n- Busca integrada, visualização em lista e grade de álbuns e navegação em bibliotecas locais grandes\n- Retomar reprodução, marcadores, repetição A-B e velocidade de reprodução, úteis para audiolivros e faixas longas, além de letras armazenadas localmente\n- Predefinições de EQ e bandas manuais, ReplayGain incorporado ao arquivo e reprodução sem intervalos\n- Harmonia: ouça a música atual sobreposta a ela mesma alguns compassos depois, em cânone, ou junto com outra da fila, em um mashup com andamento e tom ajustados\n- Gerenciamento de playlists com importação e exportação M3U/M3U8\n- Backup e restauração manuais de todos os dados do app e do histórico de audição\n- Resumo geral de reproduções, tempo de audição e faixas únicas\n- Transcrição e tradução por IA apenas de áudios aprovados pelo usuário, com exportação em TXT, SRT, LRC e JSON\n\nSomente o áudio que você selecionar e aprovar para transcrição ou tradução por IA será enviado ao servidor para processamento.\n\nAlguns recursos avançados de audição estão disponíveis com a compra única do Melivra Pro. Créditos de IA são consumíveis vendidos separadamente e não estão incluídos no Pro.",
    "faqTitle": "Perguntas frequentes",
    "faq": [
      {
        "question": "O Melivra tem anúncios ou assinatura?",
        "answer": "Não. O Melivra não tem anúncios nem assinatura. Alguns recursos avançados de audição estão disponíveis com a compra única do Melivra Pro, e os Créditos de IA são itens consumíveis vendidos separadamente."
      },
      {
        "question": "O que são cânones e mashups?",
        "answer": "São duas formas de ouvir com a Harmonia. O cânone toca a música atual sobreposta a ela mesma alguns compassos depois. O mashup toca essa música junto com outra da fila, com andamento e tom ajustados."
      },
      {
        "question": "Meus arquivos de música são enviados para um servidor?",
        "answer": "Na reprodução normal, não. Apenas o áudio que você selecionar e aprovar para transcrição ou tradução por IA é enviado para esse processamento."
      },
      {
        "question": "Como funcionam a transcrição e a tradução por IA?",
        "answer": "Depois de aprovar o áudio selecionado, você pode usar Créditos de IA comprados separadamente. Os resultados salvos podem ser exportados em TXT, SRT, LRC ou JSON. O Melivra Pro não inclui Créditos de IA."
      }
    ]
  },
  "de": {
    "seoTitle": "Melivra - Offline-Musikplayer",
    "seoDescription": "Melivra ist ein Offline-Musikplayer für MP3 und FLAC ohne Werbung und Abo, mit Ordnern, EQ, Kanons und Mashups sowie optionaler KI-Transkription und Übersetzung.",
    "landingSubtitle": "Offline-Musikplayer",
    "body": "Melivra ist ein Offline-Musikplayer für deine eigenen Audiodateien, ohne Werbung und ohne Abo. Organisiere MP3-, FLAC-, WAV-, ALAC-, AIFF-, M4A- und OGG-Dateien in einer lokalen Bibliothek und durchsuche sie nach Album, Künstler, Komponist, Genre oder Ordner.\n\nMelivra bietet weder Streaming noch Cloud-Synchronisierung der Musikbibliothek. Bei normaler Wiedergabe werden Musikbibliothek und Hörverlauf auf deinem Gerät verwaltet.\n\n## Hauptfunktionen\n\n- Integrierte Suche, Listen- und Albumrasteransicht sowie flüssige Navigation in großen lokalen Bibliotheken\n- Wiedergabe fortsetzen, Lesezeichen, A-B-Wiederholung und Wiedergabegeschwindigkeit, auch für Hörbücher und lange Titel, sowie lokal gespeicherte Liedtexte\n- Integrierte EQ-Presets und manuelle Bänder, in Dateien gespeichertes ReplayGain und Gapless-Wiedergabe\n- Harmonie: den aktuellen Song einige Takte versetzt mit sich selbst überlagert als Kanon hören oder zusammen mit einem anderen Song aus der Warteschlange als Mashup in passendem Tempo und passender Tonart abspielen\n- Playlist-Verwaltung mit M3U/M3U8-Import und -Export\n- Manuelle Sicherung und Wiederherstellung aller App-Daten und des Hörverlaufs\n- Basisübersicht über Wiedergaben, Hörzeit und die Anzahl verschiedener Titel\n- Vom Nutzer freigegebene KI-Transkription und Übersetzung mit Export als TXT, SRT, LRC und JSON\n\nNur Audio, das du für KI-Transkription oder Übersetzung auswählst und freigibst, wird zur Verarbeitung auf den Server hochgeladen.\n\nEinige erweiterte Hörfunktionen sind mit dem einmaligen Kauf von Melivra Pro verfügbar. KI-Credits werden separat verkauft, bei der Nutzung verbraucht und sind nicht in Pro enthalten.",
    "faqTitle": "Häufige Fragen",
    "faq": [
      {
        "question": "Gibt es in Melivra Werbung oder ein Abo?",
        "answer": "Nein. Melivra hat weder Werbung noch ein Abo. Einige erweiterte Hörfunktionen sind mit dem einmaligen Kauf von Melivra Pro verfügbar. KI-Credits werden separat verkauft und bei der Nutzung verbraucht."
      },
      {
        "question": "Was sind Kanons und Mashups?",
        "answer": "Das sind zwei Arten, Songs mit der Funktion „Harmonie“ zu hören. Beim Kanon läuft der aktuelle Song einige Takte versetzt über sich selbst. Beim Mashup läuft er gleichzeitig mit einem anderen Song aus der Warteschlange, in passendem Tempo und passender Tonart."
      },
      {
        "question": "Werden meine Musikdateien auf einen Server hochgeladen?",
        "answer": "Bei normaler Wiedergabe nicht. Nur Audio, das du ausdrücklich für KI-Transkription oder Übersetzung auswählst und bestätigst, wird für diese Verarbeitung hochgeladen."
      },
      {
        "question": "Wie funktionieren KI-Transkription und Übersetzung?",
        "answer": "Nach deiner Bestätigung kannst du separat gekaufte KI-Credits verwenden. Gespeicherte Ergebnisse lassen sich als TXT, SRT, LRC oder JSON exportieren. Melivra Pro enthält keine KI-Credits."
      }
    ]
  },
  "fr": {
    "seoTitle": "Melivra - Lecteur de musique hors ligne",
    "seoDescription": "Melivra lit vos MP3 et FLAC hors ligne, sans pub ni abonnement : dossiers, EQ, écoute en canon ou en mashup, transcription et traduction par IA en option.",
    "landingSubtitle": "Lecteur de musique hors ligne",
    "body": "Melivra est un lecteur de musique hors ligne conçu pour vos propres fichiers audio, sans publicité ni abonnement. Regroupez vos fichiers MP3, FLAC, WAV, ALAC, AIFF, M4A et OGG dans une bibliothèque locale et parcourez-les par album, artiste, compositeur, genre ou dossier.\n\nMelivra ne propose ni streaming ni synchronisation cloud de la bibliothèque musicale. Lors d’une lecture normale, la bibliothèque et l’historique d’écoute restent gérés sur votre appareil.\n\n## Fonctions principales\n\n- Recherche intégrée, vues en liste et grille d’albums, navigation fluide dans les grandes bibliothèques locales\n- Reprise de lecture, signets, répétition A-B et vitesse de lecture, pratiques pour les livres audio et les pistes longues, ainsi que paroles intégrées ou stockées localement\n- Préréglages d’EQ et bandes manuelles, ReplayGain enregistré dans les fichiers et lecture sans interruption\n- Harmonie : écoutez le morceau en cours superposé à lui-même quelques mesures plus tard, en canon, ou en même temps qu’un autre morceau de la file, en mashup, tempo et tonalité accordés\n- Gestion des playlists avec import et export M3U/M3U8\n- Sauvegarde et restauration manuelles de toutes les données de l’app et de l’historique d’écoute\n- Résumé global du nombre de lectures, du temps d’écoute et des titres uniques\n- Transcription et traduction IA uniquement pour les fichiers audio autorisés par l’utilisateur, avec export TXT, SRT, LRC et JSON\n\nSeuls les fichiers audio que vous choisissez et autorisez pour une transcription ou une traduction IA sont envoyés au serveur pour ce traitement.\n\nCertaines fonctions d’écoute avancées sont disponibles avec l’achat unique de Melivra Pro. Les crédits IA sont consommables, vendus séparément et non inclus dans Pro.",
    "faqTitle": "Questions fréquentes",
    "faq": [
      {
        "question": "Y a-t-il de la publicité ou un abonnement dans Melivra ?",
        "answer": "Non. Melivra n’a ni publicité ni abonnement. Certaines fonctions d’écoute avancées sont disponibles avec l’achat unique de Melivra Pro, et les crédits IA sont des achats consommables vendus séparément."
      },
      {
        "question": "Que sont les canons et les mashups ?",
        "answer": "Ce sont deux façons d’écouter vos morceaux avec Harmonie. Le canon joue le morceau en cours superposé à lui-même, quelques mesures plus tard. Le mashup le joue en même temps qu’un autre morceau de la file, tempo et tonalité accordés."
      },
      {
        "question": "Mes fichiers audio sont-ils envoyés à un serveur ?",
        "answer": "Pas pendant la lecture normale. Seuls les fichiers audio que vous choisissez et autorisez pour une transcription ou une traduction IA sont envoyés pour ce traitement."
      },
      {
        "question": "Comment fonctionnent la transcription et la traduction IA ?",
        "answer": "Après avoir autorisé le fichier choisi, vous pouvez utiliser des crédits IA achetés séparément. Les résultats enregistrés peuvent être exportés en TXT, SRT, LRC ou JSON. Melivra Pro n’inclut pas de crédits IA."
      }
    ]
  },
  "es": {
    "seoTitle": "Melivra - Reproductor de música sin conexión",
    "seoDescription": "Melivra reproduce MP3 y FLAC sin conexión, sin anuncios ni suscripción, con carpetas, EQ, cánones y mashups, además de transcripción y traducción con IA opcionales.",
    "landingSubtitle": "Reproductor de música sin conexión",
    "body": "Melivra es un reproductor de música sin conexión para tus propios archivos de audio, sin anuncios ni suscripción. Organiza MP3, FLAC, WAV, ALAC, AIFF, M4A y OGG en una sola biblioteca local y explora por álbum, artista, compositor, género o carpeta.\n\nMelivra no ofrece streaming ni sincronización de la biblioteca musical en la nube. Durante la reproducción normal, la biblioteca y el historial de escucha se gestionan en el dispositivo.\n\n## Funciones principales\n\n- Búsqueda integrada, vistas de lista y cuadrícula de álbumes y navegación por bibliotecas locales grandes\n- Reanudar reproducción, marcadores, repetición A-B y velocidad de reproducción, útiles para audiolibros y pistas largas, además de letras integradas o guardadas localmente\n- Preajustes de EQ y bandas manuales, ReplayGain integrado en el archivo y reproducción sin pausas\n- Armonía: escucha la canción actual superpuesta a sí misma unos compases después, en canon, o junto con otra de la cola, en un mashup con el tempo y la tonalidad ajustados\n- Gestión de playlists con importación y exportación M3U/M3U8\n- Copia de seguridad y restauración manual de todos los datos de la app y del historial de escucha\n- Resumen general de reproducciones, tiempo de escucha y pistas únicas\n- Transcripciones y traducciones con IA solo para audio aprobado por el usuario, con exportación TXT, SRT, LRC y JSON\n\nSolo se sube al servidor el audio que selecciones y autorices para transcripción o traducción con IA.\n\nAlgunas funciones de escucha avanzadas están disponibles con la compra única de Melivra Pro. Los créditos de IA se consumen con el uso, se venden por separado y no están incluidos en Pro.",
    "faqTitle": "Preguntas frecuentes",
    "faq": [
      {
        "question": "¿Melivra tiene anuncios o suscripción?",
        "answer": "No. Melivra no tiene anuncios ni suscripción. Algunas funciones de escucha avanzadas están disponibles con la compra única de Melivra Pro, y los créditos de IA se consumen con el uso y se venden por separado."
      },
      {
        "question": "¿Qué son los cánones y los mashups?",
        "answer": "Son dos formas de escuchar con Armonía. El canon reproduce la canción actual superpuesta a sí misma unos compases después. El mashup la reproduce junto con otra canción de la cola, con el tempo y la tonalidad ajustados."
      },
      {
        "question": "¿Se suben mis archivos de música a un servidor?",
        "answer": "Durante la reproducción normal, no. Solo se sube el audio que selecciones y apruebes expresamente para una transcripción o traducción con IA."
      },
      {
        "question": "¿Cómo funcionan la transcripción y la traducción con IA?",
        "answer": "Después de aprobar el audio seleccionado, puedes usar créditos de IA comprados por separado. Los resultados guardados se pueden exportar en TXT, SRT, LRC o JSON. Melivra Pro no incluye créditos de IA."
      }
    ]
  }
};

export function getMelivraProductCopy(locale: AllSiteLocale): MelivraProductCopy {
  return copy[locale];
}
