import { NavBar, FooterBaseAdvanced, Cursor } from '@lcmtop/modules/template_components';
import { Card, TimelineItem } from '@lcmtop/modules/components';
import { useTranslation } from 'react-i18next';
import { showToast, ToastType } from '@lcmtop/modules/toast';
import Icons from '@lcmtop/modules/icons';
import LoadingPage from '@lcmtop/modules/loadingpage';
import { useState, useEffect, useRef, type JSX } from 'react';
import RevealArticle from '@lcmtop/modules/tool/RevealArticle';
import '@lcmtop/modules/basecss';
import './css/homepage.scss';
import { version } from "../../package.json";
import config from "../../LCMTOP_CONFIG.json";

function Homepage() {
  const { t, i18n } = useTranslation();
  const [loading, setLoading] = useState<boolean>(true);
  const [bgLoaded, setBgLoaded] = useState<boolean>(false);
  const [subtitleLoaded, setSubtitleLoaded] = useState<boolean>(false);
  const subtitleFetchedRef = useRef<boolean>(false);
  const [subtitle, setSubtitle] = useState<string>(config.homepage.subtitle_fallback);
  const [subtitleDsp, setSubtitleDsp] = useState<string>("");

  const timeRanges: {max: number, value: string}[] = [
    { max: 5, value: 'late_night' },
    { max: 8, value: 'morning' },
    { max: 10, value: 'forenoon' },
    { max: 12, value: 'noon' },
    { max: 15, value: 'afternoon_early' },
    { max: 18, value: 'afternoon' },
    { max: 21, value: 'evening' },
    { max: 23, value: 'night' }
  ];

  const greet: string = timeRanges.find(range => (new Date().getHours()) <= range.max)?.value || '';

  useEffect(() => {
    if (bgLoaded && i18n.isInitialized && subtitleLoaded) {
      const timer = setTimeout(() => setLoading(false), 300);
      return () => clearTimeout(timer);
    }
  }, [bgLoaded, i18n.isInitialized, subtitleLoaded]);

  useEffect(() => {
    if (!loading && localStorage.getItem("version") !== version) {
      localStorage.setItem("version", version);
      showToast.nohook(
        t("index.version.update", {ver: version}),
        {
          duration: 5000
        }
      );
    }
  }, [loading, t]);

  useEffect(() => {
    if (!loading) {
      showToast.nohook(t("index.greeting." + greet));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, greet]);

  useEffect(() => {
    if (subtitleFetchedRef.current) return;
    subtitleFetchedRef.current = true;
    if (!subtitleLoaded) {
      fetch(
        config.homepage.subtitle.replace("%LANG", i18n.language),
        {
          signal: AbortSignal.timeout(3000)
        }
      ).then(resp => resp.text()).then((text: string) => {
        setSubtitle(text);
        setSubtitleLoaded(true);
      }).catch(() => {
        showToast.nohook(
          t("index.load_failed.subt"),
          { type: ToastType.Error }
        );
        setSubtitle(config.homepage.subtitle_fallback);
        setSubtitleLoaded(true);
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subtitleLoaded, t]);

  useEffect(() => {
    if (loading || !subtitle) return;
    // 尊重减少动效偏好
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      queueMicrotask(() => setSubtitleDsp(subtitle));
      return;
    }

    let idx = 0;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      if (idx >= subtitle.length) return;
      idx += 1;
      setSubtitleDsp(subtitle.slice(0, idx));
      if (idx < subtitle.length) {
        timer = setTimeout(step, 50);
      }
    };

    step();
    return () => clearTimeout(timer);
  }, [loading, subtitle]);

  const cardsData: {
    link: string,
    title: string,
    content: string,
    filter: [string, string],
    targetblank?: boolean
  }[] = [
    {
      link: 'https://github.com/LiaoxyuCM/lcmtop_reacted',
      title: t("content.card.siterepo.title"),
      content: t("content.card.siterepo.content"),
      filter: ["red2gh", "program"],
      targetblank: true
    },
    {
      link: 'https://github.com/LiaoxyuCM/lcmtop_reacted/issues',
      title: t("content.card.feedback.title"),
      content: t("content.card.feedback.content"),
      filter: ["red2gh", "sitesupport"],
      targetblank: true
    },
    {
      link: '/styletest',
      title: t("content.card.teststyle.title"),
      content: t("content.card.teststyle.content"),
      filter: ["thissite", "sitetool"],
      targetblank: false
    },
    {
      link: 'https://liaoxyucm.top',
      title: "liaoxyucm.top",
      content: t("content.card.return2liaoxyucmtop.content"),
      filter: ["thissite", "sitesupport"],
      targetblank: true
    }
  ];

  const articles: { name: string; el: JSX.Element }[] = [
    {
      name: "about",
      el: <p>{t("index.about.p1")}</p>,
    },
    {
      name: "portfolio",
      el: (
        <>
          <h3>{t("index.portfolio")}</h3>
          <div className="cards">
            {cardsData.map((card, index) => {
              return (
                <Card
                  link={card.link}
                  title={card.title}
                  content={card.content}
                  iconAttach={card.filter.includes("red2gh") ? <Icons.GitHub /> : <></>}
                  targetblank={card.targetblank}
                  key={index}
                />
              );
            })}
          </div>
        </>
      ),
    },
    {
      name: "timeline",
      el: (
        <>
          <h3>{t("index.timeline.title")}</h3>
          <ol className="timeline">
            {(
              [
                {
                  time: "2026/4/25",
                  title: t("index.timeline.t1.title"),
                  desc: t("index.timeline.t1.desc"),
                },
                {
                  time: "2026/6/5",
                  title: t("index.timeline.t2.title"),
                  desc: "reactdemo.liaoxyucm.top => llcm.top"
                },
                {
                  time: "2026/8/12",
                  title: t("index.timeline.t3.title"),
                  desc: t("index.timeline.t3.desc"),
                },
                {
                  time: "2026/12/12",
                  title: t("index.timeline.t4.title"),
                  desc: t("index.timeline.t4.desc"),
                },
              ] as { time: string; title: string; desc: string }[]
            ).map(({
              time,
              title,
              desc
            }, i: number) => (
              <TimelineItem
                key={i}
                time={time}
                title={title}
                content={desc}
              />
            ))}
          </ol>
        </>
      ),
    },
    {
      name: "skills",
      el: (
        <>
          <h3>{t("index.skills.title")}</h3>
          <div className="skill-groups">
            {(
              [
                {
                  group: t("index.skills.frontend"),
                  items: ["React", "TypeScript", "SCSS", "Vite", "i18next"],
                },
                {
                  group: t("index.skills.backend"),
                  items: ["Python", "Django", "PHP", "Nginx", "MySQL"],
                },
                {
                  group: t("index.skills.tools"),
                  items: ["Linux", "Git", "GitHub Actions", "Neovim"],
                },
              ] as { group: string; items: string[] }[]
            ).map((g) => (
              <div className="skill-group" key={g.group}>
                <span className="skill-group__name">{g.group}</span>
                <div className="skill-group__tags">
                  {g.items.map((s: string) => (
                    <span className="skill-tag" key={s}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      ),
    },
    {
      name: "contact",
      el: (
        <>
          <h3>{t("index.contact")}</h3>
          <ul>
            <li><a href="mailto:me@liaoxyucm.top">me@liaoxyucm.top</a></li>
            <li><a href="https://github.com/LiaoxyuCM">GitHub</a></li>
          </ul>
        </>
      ),
    },
  ];


  return (
    <>
      <LoadingPage
        useTranslation={useTranslation}
        isLoading={loading}
        l_bg={bgLoaded}
        l_subt={subtitleLoaded}
        l_i18n={i18n.isInitialized}
      />
      <img
        className="homepage back-img"
        style={{ opacity: bgLoaded ? 1 : 0 }}
        src={config.homepage.wallpaper}
        onLoad={() => setBgLoaded(true)}
        onError={() => {
          setBgLoaded(true);
          showToast.nohook(t("index.load_failed.bg"), { type: ToastType.Error });
        }}
        alt=""
      />
      {!loading && (
        <>
          <Cursor />
          <NavBar
            useTranslation={useTranslation}
            fixpos={true}
            operations={{
              friendlink: true,
              github: {
                appear: true,
                yourUsername: "LiaoxyuCM"
              }
            }}
            title={{
              content: "llcm.top",
              link: "/"
            }}
          />
          <div className="homepage hpg-body">
            <section className="homepage overlay">
              <h1 className="cur-target">{t("index.welcome")}</h1>
              <p className="homepage subtitle">{subtitleDsp}</p>
              <Icons.Scrolldown />
            </section>

            <div className="homepage main-parent">
              <div className="homepage content-grid">
                <aside className="homepage intro-panel">
                  <h2 className="intro-panel__title">{t("index.about.title")}</h2>
                  <div className="intro-panel__cards">
                    {([
                      {
                        label: t("index.intro.role", "Role"),
                        value: "Frontend Developer / Also works on Backend"
                      },
                      {
                        label: t("index.intro.stack", "Stack"),
                        value: "React · TypeScript · SCSS · Python Django · PHP · Linux"
                      },
                      {
                        label: t("index.intro.focus", "Focus"),
                        value: "Web · UI"
                      },
                      {
                        label: t("index.intro.contact", "Contact"),
                        value: "me@liaoxyucm.top"
                      }
                    ] as {label: string; value: string}[]).map(({label, value}, idx: number) => (
                      <div className="intro-card" key={idx}>
                        <span className="intro-card__label">{label}</span>
                        <span className="intro-card__value">{value}</span>
                      </div>
                    ))}
                  </div>
                </aside>

                <main className="homepage main-content">
                  {articles.map(({ name, el }, index) => (
                    <RevealArticle key={name} name={name} delay={index * 80}>
                      {el}
                    </RevealArticle>
                  ))}
                </main>
              </div>

              <footer style={{ margin: 0 }}>
                <FooterBaseAdvanced
                  copyrightContent={`GPLv3 - © LiaoxyuCM Lclimir × FrontMeteor 2024-${new Date().getFullYear()}`}
                  useTranslation={useTranslation}
                />
              </footer>
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default Homepage;
