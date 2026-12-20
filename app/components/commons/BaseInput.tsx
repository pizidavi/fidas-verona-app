import { EyeIcon, EyeOffIcon } from 'lucide-react-native';
import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TextInput, type TextInputProps, View } from 'react-native';
import colors from '../../../colors';
import type { Dictionary } from '../../locales';
import { clx } from '../../utils/utils';
import LocaleText, { type LocaleTextProps } from './LocaleText';

export type BaseInputProps = {
  /** Top title */
  title?: LocaleTextProps['text'];
  /** Description */
  description?: LocaleTextProps['text'];
  /** Icon */
  icon?: (props: { size?: number; color?: string; className?: string }) => React.JSX.Element;
  /** Placeholder */
  placeholder?: Dictionary;
} & Omit<TextInputProps, 'placeholder'>;

/**
 * Input component
 * @param props
 */
function BaseInput(props: BaseInputProps) {
  const { title, description, placeholder, className, secureTextEntry, ...rest } = props;

  // Hooks
  const { t } = useTranslation();

  // State
  const [isSecureText, setIsSecureText] = useState(secureTextEntry);

  // Memos
  const inputPlaceholder = useMemo(() => {
    if (placeholder === undefined) return;
    return t(placeholder);
  }, [placeholder]);

  const SecureTextIcon = useMemo(() => (isSecureText ? EyeOffIcon : EyeIcon), [isSecureText]);

  // Callbacks
  const handleIconPress = useCallback(() => {
    setIsSecureText(prev => !prev);
  }, []);

  // Render
  return (
    <View className='gap-1'>
      {title !== undefined && <LocaleText text={title} className='font-semibold text-dark-500' />}
      <View className={clx('flex-row items-center rounded border px-2', className)}>
        {props.icon && <props.icon size={20} color={colors.dark[300]} className='m-1' />}
        <TextInput
          className='flex-1 py-1 text-lg text-dark-500'
          placeholder={inputPlaceholder}
          secureTextEntry={isSecureText}
          {...rest}
        />
        {isSecureText !== undefined && (
          <SecureTextIcon color={colors.dark[300]} onPress={handleIconPress} className='ml-1' />
        )}
      </View>
      {description !== undefined && <LocaleText text={description} className='text-dark-300' />}
    </View>
  );
}

export default BaseInput;
