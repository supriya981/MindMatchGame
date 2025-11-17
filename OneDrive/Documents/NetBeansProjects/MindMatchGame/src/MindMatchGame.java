import javax.swing.*;
import java.awt.*;
import java.awt.event.*;
import java.util.ArrayList;
import java.util.Collections;
import javax.swing.Timer;

public class MindMatchGame extends JFrame {
    private CardButton firstCard = null;
    private CardButton secondCard = null;

    private final JLabel timerLabel = new JLabel("Time: 0 sec");
    private final JLabel scoreLabel = new JLabel("Score: 0");

    private int score = 0;
    private int time = 0;

    private Timer mainTimer;   // main timer reference

    public MindMatchGame() {
        setupGameUI();
        loadBoard();
        startTimer();
    }

    private void setupGameUI() {
        setTitle("MindMatch Game");
        setSize(450, 450);
        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setLayout(new BorderLayout());

        JPanel topPanel = new JPanel();
        topPanel.add(timerLabel);
        topPanel.add(scoreLabel);

        JButton restartButton = new JButton("Restart");
        restartButton.addActionListener(e -> resetGame());
        topPanel.add(restartButton);

        add(topPanel, BorderLayout.NORTH);
    }

    private void loadBoard() {
        JPanel grid = new JPanel();
        grid.setLayout(new GridLayout(4, 4));

        ArrayList<Integer> numbers = new ArrayList<>();
        for (int i = 1; i <= 8; i++) {
            numbers.add(i);
            numbers.add(i);
        }
        Collections.shuffle(numbers);

        for (int n : numbers) {
            CardButton card = new CardButton(n);
            card.addActionListener(new CardClickListener());
            grid.add(card);
        }

        add(grid, BorderLayout.CENTER);
    }

    // ---------- TIMER ----------
    private void startTimer() {
        if (mainTimer != null) mainTimer.stop();

        mainTimer = new Timer(1000, (ActionEvent e) -> {
            time++;
            timerLabel.setText("Time: " + time + " sec");
        });

        mainTimer.start();
    }

    // ---------- MATCH CHECK ----------
    private void checkMatch() {

        if (firstCard.getNumber() == secondCard.getNumber()) {

            firstCard.setMatched(true);
            secondCard.setMatched(true);

            score += 10;
            scoreLabel.setText("Score: " + score);

        } else {

            Timer flipBack = new Timer(800, (ActionEvent e) -> {
                firstCard.hideCard();
                secondCard.hideCard();
            });

            flipBack.setRepeats(false);
            flipBack.start();
        }

        firstCard = null;
        secondCard = null;
    }

    // ---------- CARD CLICK ----------
    private class CardClickListener implements ActionListener {
        @Override
        public void actionPerformed(ActionEvent e) {
            CardButton clicked = (CardButton) e.getSource();

            if (clicked.isMatched() || clicked == firstCard) return;

            clicked.reveal();

            if (firstCard == null) {
                firstCard = clicked;
            } else {
                secondCard = clicked;
                checkMatch();
            }
        }
    }

    // ---------- RESET GAME ----------
    private void resetGame() {
        time = 0;
        score = 0;

        timerLabel.setText("Time: 0 sec");
        scoreLabel.setText("Score: 0");

        getContentPane().removeAll();
        setupGameUI();
        loadBoard();
        revalidate();
        repaint();

        startTimer();
    }

    // ---------- MAIN ----------
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new MindMatchGame().setVisible(true));
    }
}
