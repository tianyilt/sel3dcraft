import { useEffect, useState, useRef, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch, RootState } from "../../store";
import styles from "./index.module.scss";

const Reasons = () => {
  return (
    <div className={styles["local-exploration-panel"]}>
      <h2>Reasons</h2>
      <div className={styles["result-details"]}>
        I am happy to join with you today in what will go down in history as the
        greatest demonstration for freedom in the history of our nation. very
        hamlet, from every state and every city, we will be able to speed up
        that day when all of God’s children, black men and white men, Jews and
        Gentiles, Protestants and Catholics, will be able to join hands and sing
        in the words of the old Negro spiritual, “Free at last! free at last!
        thank God Almighty, we are free at last!”
      </div>
    </div>
  );
};

export default Reasons;
