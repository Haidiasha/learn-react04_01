import { useState } from 'react';
import { FeedbackOptions } from '../Feedback/FeedbackOptions';
import { Statistics } from '../Feedback/Statistics';
import { Notification } from '../Feedback/Notification';
import { Container, FeedbackContainer, Head, HeadStat } from './App.styled';

export const App = () => {
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  const onLeaveFeedback = option => {
    switch (option) {
      case 'good':
        setGood(good + 1);
        break;
      case 'neutral':
        setNeutral(neutral + 1);
        break;
      case 'bad':
        setBad(bad + 1);
        break;
      default:
        break;
    }
  };

  const countTotalFeedback = () => {
    return good + neutral + bad;
  };

  const countPositiveFeedbackPercentage = () => {
    return Number.parseInt(
      countTotalFeedback() > 0 ? (good / countTotalFeedback()) * 100 : 0
    );
  };

  const total = countTotalFeedback();
  const positivePercentage = countPositiveFeedbackPercentage();

  return (
    <Container>
      <FeedbackContainer>
        <Head>Please leave the feedback</Head>
        <FeedbackOptions
          options={['good', 'neutral', 'bad']}
          onLeaveFeedback={onLeaveFeedback}
        />
        <HeadStat>Statistics</HeadStat>
        {countTotalFeedback() > 0 ? (
          <Statistics
            good={good}
            neutral={neutral}
            bad={bad}
            total={total}
            positivePercentage={positivePercentage}
          />
        ) : (
          <Notification message="There is no feedback"></Notification>
        )}
      </FeedbackContainer>
    </Container>
  );
};
