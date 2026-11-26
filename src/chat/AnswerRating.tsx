import { useState, type ChangeEvent } from 'react';
import { Button } from '../button/Button';
import { FormField } from '../form/field/FormField';
import { Textarea } from '../form/textarea/Textarea';
import { useMessages } from '../locale/LocaleContext';
import * as s from './AnswerRating.css';

export type Rating = 'helpful' | 'notHelpful';

export interface AnswerRatingProps {
  /** Called with the rating, and with the reason when "not helpful" was explained. */
  onRate: (rating: Rating, reason: string) => void;
  /** Default: "Was this answer helpful?". */
  question?: string;
}

/**
 * Asks whether an answer helped: two buttons with words on them (not thumbs, which mean different
 * things to different people). "Not helpful" opens a box to say why; sending it is optional.
 * Once rated, it thanks the person and is done.
 */
export function AnswerRating({ onRate, question }: AnswerRatingProps) {
  const { rating } = useMessages();
  const [step, setStep] = useState<'asking' | 'explaining' | 'done'>('asking');
  const [reason, setReason] = useState('');

  const handleHelpful = () => {
    onRate('helpful', '');
    setStep('done');
  };
  const handleNotHelpful = () => setStep('explaining');
  const handleReason = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setReason(event.currentTarget.value);
  };
  const handleSend = () => {
    onRate('notHelpful', reason.trim());
    setStep('done');
  };

  if (step === 'done') {
    return (
      <p className={s.thanks} role="status">
        {rating.thanks}
      </p>
    );
  }

  return (
    <div className={s.root}>
      <div className={s.ask}>
        <span className={s.question}>{question ?? rating.question}</span>
        <Button variant="outline" size="sm" onClick={handleHelpful}>
          {rating.helpful}
        </Button>
        <Button
          variant="outline"
          size="sm"
          aria-pressed={step === 'explaining'}
          onClick={handleNotHelpful}
        >
          {rating.notHelpful}
        </Button>
      </div>
      {step === 'explaining' && (
        <div className={s.explain}>
          <FormField label={rating.reason}>
            <Textarea size="sm" value={reason} onChange={handleReason} />
          </FormField>
          <div>
            <Button size="sm" onClick={handleSend}>
              {rating.send}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
