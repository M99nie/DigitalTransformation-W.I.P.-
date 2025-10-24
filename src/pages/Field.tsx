import React from "react";
import styles from "../styles/Home.module.css";

export default function Field() {
    const playersCount = 10;

    // Слоты расположения вокруг центрального квадрата
    const slotsOrder = [
        { top: "150px", left: "45px" },   // низ правый
        { top: "-150px", left: "-45px" }, // верх левый
        { top: "150px", left: "-45px" },  // низ левый
        { top: "-150px", left: "45px" },  // верх правый
        { top: "0px", left: "-125px" }, // слева центр
        { top: "0px", left: "125px" },  // справа центр
        { top: "-100px", left: "-125px" }, // слева верх
        { top: "100px", left: "125px" },   // справа низ
        { top: "100px", left: "-125px" },  // слева низ
        { top: "-100px", left: "125px" },  // справа верх
    ];

    const playerPositions = slotsOrder.slice(0, playersCount);

    return (
        <div className={styles.container}>
            <button className={styles.theme} onClick={() => alert("Тема")}>?</button>
            {playerPositions.map((pos, i) => (
                <div
                    key={i}
                    className={styles.player}
                    style={{
                        top: `calc(50% + ${pos.top})`,
                        left: `calc(50% + ${pos.left})`
                    }}
                >
                    <div className={styles.playerRole}>
                        {`Роль ${i + 1}`}
                    </div>
                    <div className={styles.playerName}>
                        {`Игрок ${i + 1}`}
                    </div>
                </div>
            ))}
        </div>
    );
}
