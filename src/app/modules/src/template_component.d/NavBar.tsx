import { useState, useEffect, type Dispatch, type SetStateAction } from "react";
import type { useTranslation as useTranslationHook } from "react-i18next";
import LangSwitcher, { type LangDetailProps } from "./lib/LangSwitcher"; 
import Icons from "../icons";

type UseTranslationHook = typeof useTranslationHook;

interface GitHubProps {
  appear?: boolean;
  yourUsername?: string
}

export interface OperationProps {
  friendlink?: boolean;
  github?: GitHubProps;
  accepted_langs?: LangDetailProps[]
}

function NavBarBaseContent(
  { useTranslation, darkmode, setDarkmode, verbose = false, operations = {
    friendlink: false, github: {
      appear: false,
      yourUsername: "SomeoneOnGithub"
    }, accepted_langs: []
  } }:
  { useTranslation: UseTranslationHook, darkmode: boolean, setDarkmode: Dispatch<SetStateAction<boolean>>, verbose?: boolean, friendlink?: boolean, operations?: OperationProps }
) {
  const { t } = useTranslation();
  return (
    <>
      <LangSwitcher
        useTranslation={useTranslation}
        verbose={verbose}
        accepted_langs={operations.accepted_langs ?? []}
      />
      <a href="#" onClick={(e) => {
        e.preventDefault();
        const newDarkmode = !darkmode;
        setDarkmode(newDarkmode);
        localStorage.setItem("darkmode", (!darkmode).toString());
        if (newDarkmode) {
          document.body.classList.add('dark');
        } else {
          document.body.classList.remove('dark');
        }
      }}>
        {darkmode ?
          (
            verbose ?
              t("lcmtop_modules.nav.theme.light") :
              <Icons.LightMode />
          ) :
          (
            verbose ?
              t("lcmtop_modules.nav.theme.dark") :
              <Icons.DarkMode />
          )
        }
      </a>
      {operations.github?.appear && (
        <a href={"https://github.com/"+window.encodeURIComponent(operations.github.yourUsername ?? "SomeoneOnGithub")} target="_blank">
          {verbose ?
            <>GitHub</> :
            <Icons.GitHub />
          }
        </a>
      )}
      {operations.friendlink && (
        <a href="/friendlinks">
          {verbose ? (
            t("index.nav.friendlinks")
          ) : (
            <Icons.FriendLink />
          )}
        </a>
      )}
    </>
  )
}

export interface TitleProps {
  content?: string;
  link?: string
}

export default function NavBar({useTranslation, fixpos = false, title = {content: "Page", link: "/"}, operations = {}}: {useTranslation: UseTranslationHook; fixpos?: boolean; title?: TitleProps; operations?: OperationProps}) {
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isUnscrolled, setIsUnscrolled] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);

  // read color theme (light / dark) from localStorage and set it to the root element
  const [darkmode, setDarkmode] = useState<boolean>(
    Boolean(localStorage.getItem("darkmode") === "true")
  );

  // Navbar on Mobile device
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 600);
    };
    window.addEventListener('resize', handleResize);

    handleResize();

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsUnscrolled(window.scrollY < 21);
      setProgress(window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) * 100);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav
      className={
        isUnscrolled ? 'unscrolled' : ''
      }
      style={fixpos ? {position: 'fixed'} : {}}
    >
      <div className="navbar-progress" style={{
        width: `${progress}%`,
        backgroundColor: (darkmode ? `hsl(${(212.98 + progress*3.6) % 360}deg 97.71% 65.69%)` : `hsl(${(225.93 + progress*3.6) % 360}deg 70.73% 40.2%)`)
      }}/>
      <a href={title.link}>{title.content}</a>
      <div
        className="pe" style={{ display: isMobile ? "" : "none" }}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <Icons.Menu />
      </div>
      <div className="pc" style={{ display: isMobile ? "none" : "" }}>
        <NavBarBaseContent useTranslation={useTranslation} darkmode={darkmode} setDarkmode={setDarkmode} operations={operations} />
      </div>

      {isMobile && ( // 死磕deepseek的第n天
        <>
          <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
            <button className="close-btn ignore-button-default-style" onClick={() => setIsMenuOpen(false)}>✕</button>
            <NavBarBaseContent useTranslation={useTranslation} verbose={true} darkmode={darkmode} setDarkmode={setDarkmode} operations={operations} />
          </div>
        </>
      )}
    </nav>
  );
}
