import { useState, type JSX } from "react";
import { Card, TimelineItem, SelectBar, CodeField, DropdownRewrite } from "@lcmtop/modules/components"
import { useTranslation } from 'react-i18next';

export default function Styletest() {
  const { t } = useTranslation();
  const [isToggleButtonActive, sistba] = useState<boolean>(false);
  const te = (data: string, params?: Record<string, string>) => (t("teststyle.element." + data, params));

  const dropdownMenuContent: string[] = [" select>option+"].concat(Array(50).fill("")).map((value: string, index: number) => (
    te("choice") + `${index}${value}`
  ));

  const [dropdownCurrentSelected, setDdCurrSel] = useState<number>(0);
  return (
    <>
      {[1, 2, 3, 4, 5, 6].map((level: number) => {
        const Tag = `h${level}` as keyof JSX.IntrinsicElements;
        return (
          <Tag key={level}>
            {te("header", { lvl: String(level) })} h{level}
          </Tag>
        );
      })}
      <p>
        {te("p")} p&nbsp;
        <strong>{te("strong")} p&gt;strong</strong>&nbsp;
        <em>{te("em")} p&gt;em</em>&nbsp;
        <u>{te("u")} p&gt;u</u>&nbsp;
        <del>{te("del")} p&gt;del</del>
        <br />
        <a href="#" onClick={(e) => { e.preventDefault() }}>
          {te("a")} [p&gt;]a
        </a>
      </p>
      <CodeField>
        {([
          [["comment", `# ${te("code.comment")} CodeField(...)`]],
          [
            ["keyword", "from"],
            ["namespace", " django.http "],
            ["keyword", "import"],
            ["type", " HttpResponse"],
            ["punctuation", ","],
            ["type", " HttpRequest"],
          ],
          [
            ["keyword", "def"],
            ["function", " helloView"],
            ["punctuation", "("],
            ["variable", "request"],
            ["punctuation", ":"],
            ["type", " HttpRequest"],
            ["punctuation", "):"],
          ],
          [
            ["builtin", "    print"],
            ["punctuation", "("],
            ["string", '"Test"'],
            ["punctuation", ")"],
          ],
          [
            ["keyword", "    return"],
            ["type", " HttpResponse"],
            ["punctuation", "("],
            ["string", 'f"Hello from '],
            ["punctuation", "{"],
            ["variable", "request"],
            ["punctuation", "."],
            ["property", "GET"],
            ["punctuation", "."],
            ["function", "get"],
            ["punctuation", "("],
            ["string", "'name'"],
            ["punctuation", ","],
            ["string", " 'React.ts'"],
            ["punctuation", ")}"],
            ["string", '!"'],
            ["punctuation", ")"],
          ],
        ] as [string, string][][]).map((line: [string, string][], i: number) => (
          <div key={i}>
            {line.map(([cls, text]: [string, string], j: number) => (
              <span key={j} className={`code-${cls}`}>
                {text}
              </span>
            ))}
          </div>
        ))}
      </CodeField>
      <button>{te("button.default")} button</button>
      <button
        className={isToggleButtonActive ? "selected" : ""}
        onClick={()=>{
          sistba(!isToggleButtonActive);
        }}
      >{te("button.toggle")}</button>
      <div className="buttongroup">
        <button>{te("button.default")} 1 .buttongroup&gt;button+</button>
        <button>{te("button.default")} 2</button>
        <button className="selected">
          {te("button.highlighted")} button.selected
        </button>
        <button disabled>{te("button.disabled")} button[disabled]</button>
      </div>
      <input
        name="namefield.teststyle.input"
        type="text"
        placeholder={te("input") + " input"}
      />
      <textarea
        name="namefield.teststyle.textarea"
        placeholder={te("textarea") + " textarea"}>
      </textarea>
      <DropdownRewrite
        choices={dropdownMenuContent}
        onChange={(index) => {setDdCurrSel(index)}}
        searchPlaceholder={t("lcmtop_modules.recommended.dropdown.search")}
      >
        <button>{dropdownMenuContent[dropdownCurrentSelected]}</button>
      </DropdownRewrite>
      <SelectBar
        choices={[
          te("selectbar") + " SelectBar(...)",
          te("selectbar"),
          te("selectbar")
        ]}
      />
      <br />

      <div className="hint">
        {te('hint.single')} .hint
      </div>
      <br />
      <p>{te('hintgroup')} .hintgroup&gt;.hint</p>
      <div className="hintgroup">
        {['error', 'warn', 'success', 'info', 'debug'].map((type: string) => (
          <div className={`hint ${type}`} key={type}>
            {t(`teststyle.lvl.${type}`) + te('hint.default')} div.hint.{type}
          </div>
        ))}
      </div>
      <ul>
        {[" ul>li+", "", ""].map((value: string, index: number) => (
          <li key={index}>{te("list") + value}</li>
        ))}
      </ul>
      <div className="cards">
        <Card
          title={te("card.normal")}
          content="div.cards&gt;Card(...)"
          link=""
        />
        <Card
          title={te("card.normal")}
          content="Lorem ipsum dolor sit amet"
          link=""
        />
        <Card
          title={te("card.normal")}
          content="Lorem ipsum dolor sit amet"
          link=""
        />
      </div>
      <table>
        <thead>
          <tr>
            <th>{te("table.col")} table&gt;thead&gt;tr&gt;th+</th>
            <th>{te("table.col")}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{te("table.value")} table&gt;tbody&gt;tr+&gt;td+</td>
            <td>{te("table.value")}</td>
          </tr>
          <tr>
            <td>{te("table.value")}</td>
            <td>{te("table.value")}</td>
          </tr>
        </tbody>
      </table>
      <ol className="timeline">
        <TimelineItem
          time="2026/12/11"
          title={te("timeline")}
          content=".timeline&gt;.timeline-item+&gt;{.timeline-dot, .timeline-date, .timeline-content&gt;p}"
        />
        <TimelineItem
          time="2026/12/12"
          title={te("timeline")}
          content="ol.timeline&gt;TimelineItem(...)"
        />
      </ol>
      <a href="/styletest/play/toast">
        {t("teststyle.toast.enter")}
      </a>
    </>
  )
}
