import React from "react";
import styles from "./Syntax-Highlighter.module.css";

export interface ColorPalette {
	keywords?: string; // 0: keywords, {}
	comments?: string; // 1: comments
	literals?: string; // 2: literals
	numbers?: string; // 3: numbers
	functions?: string; // 4: functions, []
	others?: string; // 5: js others
	unused?: string; // 6: not in use
	quotes?: string; // 7: inside quotes, css properties
	additional?: string; // 8: few chars
}

export interface SyntaxHighlighterProps {
	children: React.ReactNode;
	className?: string;
	palette?: ColorPalette;
}

const SyntaxHighlighter: React.FC<SyntaxHighlighterProps> = ({ children, className = "", palette = {} }) => {
	// Default colors (VS Code dark theme)
	const defaultPalette = {
		keywords: "#4EC9B0",
		comments: "#6A9955",
		literals: "#CE9178",
		numbers: "#B5CEA8",
		functions: "#DCDCAA",
		others: "#C586C0",
		unused: "#000000",
		quotes: "#9CDCFE",
		additional: "#569CD6",
	};

	const colors = { ...defaultPalette, ...palette };

	const paletteCSS = `
		@font-palette-values --syntaxPalette {
			font-family: "Syntax Highlighter";
			override-colors: 
				0 ${colors.keywords}, /* keywords, {} */
				1 ${colors.comments}, /* comments */
				2 ${colors.literals}, /* literals */
				3 ${colors.numbers}, /* numbers */
				4 ${colors.functions}, /* functions, [] */
				5 ${colors.others}, /* js others */
				6 ${colors.unused}, /* not in use */
				7 ${colors.quotes}, /* inside quotes, css properties */
				8 ${colors.additional} /* few chars */
			;
		}
	`;

	return (
		<>
			<style>{paletteCSS}</style>
			<div className={`${styles.container} ${className}`}>
				<pre className={styles.code}>{children}</pre>
			</div>
		</>
	);
};

export default SyntaxHighlighter;
