import javax.swing.JButton;

public class CardButton extends JButton {
    private final int number;
    private boolean matched = false;

    public CardButton(int number) {
        this.number = number;
        setText(""); 
        setFont(getFont().deriveFont(24f));  // big number
        setFocusPainted(false);
    }

    public int getNumber() {
        return number;
    }

    public boolean isMatched() {
        return matched;
    }

    public void setMatched(boolean matched) {
        this.matched = matched;
    }

    public void reveal() {
        setText(String.valueOf(number));
    }

    public void hideCard() {
        if (!matched) setText("");
    }
}
