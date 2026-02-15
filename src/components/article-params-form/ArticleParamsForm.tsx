import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
// Импортируем недостающие элементы формы
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';

import styles from './ArticleParamsForm.module.scss';

// Импортируем хуки, clsx и пропсы из констант
import { useState, useRef } from 'react';
import { useOutsideClickClose } from 'src/ui/select/hooks/useOutsideClickClose';
import clsx from 'clsx';
import {
	fontFamilyOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
	fontSizeOptions,
	defaultArticleState,
} from 'src/constants/articleProps';

// Описываем тип пропсов
type ArticleParamsFormProps = {
	customOptions: (options: {
		font: string;
		fontColor: string;
		backgroundColor: string;
		contentWidth: string;
		fontSize: string;
	}) => void;
	resetOptions: () => void;
};

export const ArticleParamsForm = (props: ArticleParamsFormProps) => {
	// Задаем текущее значение состояния формы
	const [formOpen, setFormOpen] = useState(false);

	// Показываем/скрываем форму
	const toggleForm = () => {
		setFormOpen(!formOpen);
	};

	// Реф формы
	const formRef = useRef<HTMLDivElement>(null);

	// Вызываем функцию клика вне компонента
	useOutsideClickClose({
		isOpen: formOpen,
		rootRef: formRef,
		onClose: () => setFormOpen(false),
		onChange: setFormOpen,
	});

	// Задаем текущее значение состояния элементов формы
	const [font, setFont] = useState(defaultArticleState.fontFamilyOption);
	const [fontColor, setFontColor] = useState(defaultArticleState.fontColor);
	const [backgroundColor, setBackgroundColor] = useState(
		defaultArticleState.backgroundColor
	);
	const [contentWidth, setContentWidth] = useState(
		defaultArticleState.contentWidth
	);
	const [fontSize, setFontSize] = useState(defaultArticleState.fontSizeOption);

	// Функция сброса заданных параметров
	const reset = () => {
		setFont(defaultArticleState.fontFamilyOption);
		setFontColor(defaultArticleState.fontColor);
		setBackgroundColor(defaultArticleState.backgroundColor);
		setContentWidth(defaultArticleState.contentWidth);
		setFontSize(defaultArticleState.fontSizeOption);
		props.resetOptions();
	};

	// Функция применения заданных параметров
	const applyChanges = () => {
		props.customOptions({
			font: font.value,
			fontColor: fontColor.value,
			backgroundColor: backgroundColor.value,
			contentWidth: contentWidth.value,
			fontSize: fontSize.value,
		});
		setFormOpen(false);
	};

	return (
		<>
			<ArrowButton isOpen={formOpen} onClick={toggleForm} />
			<aside
				className={clsx(styles.container, formOpen && styles.container_open)}
				ref={formRef}>
				<form className={styles.form} onSubmit={(e) => e.preventDefault()}>
					<Text size={31} weight={800} uppercase>
						Задайте параметры
					</Text>
					<Select
						title='Шрифт'
						selected={font}
						options={fontFamilyOptions}
						onChange={setFont}
					/>
					<RadioGroup
						title='Размер шрифта'
						selected={fontSize}
						options={fontSizeOptions}
						name='font-size'
						onChange={setFontSize}
					/>
					<Select
						title='Цвет шрифта'
						selected={fontColor}
						options={fontColors}
						onChange={setFontColor}
					/>
					<Separator />
					<Select
						title='Цвет фона'
						selected={backgroundColor}
						options={backgroundColors}
						onChange={setBackgroundColor}
					/>
					<Select
						title='Ширина контента'
						selected={contentWidth}
						options={contentWidthArr}
						onChange={setContentWidth}
					/>
					<div className={styles.bottomContainer}>
						<Button
							title='Сбросить'
							htmlType='reset'
							type='clear'
							onClick={reset}
						/>
						<Button
							title='Применить'
							htmlType='submit'
							type='apply'
							onClick={applyChanges}
						/>
					</div>
				</form>
			</aside>
		</>
	);
};
