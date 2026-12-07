import { useState } from "react";
import "./App.css";

const initialFriends = ["Alex", "Sam", "Jordan"];

function App() {
  const [friends, setFriends] = useState(initialFriends);
  const [newFriend, setNewFriend] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState(initialFriends[0]);

  const total = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  const share = friends.length > 0 ? total / friends.length : 0;

  const balances = friends.map((friend) => {
    const paid = expenses
      .filter((expense) => expense.paidBy === friend)
      .reduce((sum, expense) => sum + expense.amount, 0);

    return {
      name: friend,
      balance: paid - share,
    };
  });

  function addFriend(event) {
    event.preventDefault();

    const name = newFriend.trim();

    if (
      !name ||
      friends.length >= 6 ||
      friends.some(
        (friend) => friend.toLowerCase() === name.toLowerCase()
      )
    ) {
      return;
    }

    setFriends([...friends, name]);
    setPaidBy(name);
    setNewFriend("");
  }

  function removeFriend(name) {
    if (friends.length <= 2) return;

    setFriends(friends.filter((friend) => friend !== name));

    // Remove expenses paid by the deleted friend.
    setExpenses(
      expenses.filter((expense) => expense.paidBy !== name)
    );

    if (paidBy === name) {
      setPaidBy(friends.find((friend) => friend !== name));
    }
  }

  function addExpense(event) {
    event.preventDefault();

    const value = Number(amount);

    if (
      !description.trim() ||
      !Number.isFinite(value) ||
      value <= 0
    ) {
      return;
    }

    setExpenses([
      ...expenses,
      {
        id: crypto.randomUUID(),
        description: description.trim(),
        amount: value,
        paidBy,
      },
    ]);

    setDescription("");
    setAmount("");
  }

  function deleteExpense(id) {
    setExpenses(
      expenses.filter((expense) => expense.id !== id)
    );
  }

  function formatMoney(value) {
    return `₹${value.toFixed(2)}`;
  }

  return (
    <div className="app">
      <header className="topbar">
        <a className="brand" href="/">
          <span className="brand-icon">↗</span>
          <span>SplitEasy</span>
        </a>

        <span className="week-badge">Week 1 · Frontend</span>
      </header>

      <main className="container">
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">YOUR GROUP</span>

            <h1>
              Shared expenses,
              <br />
              <span>sorted out.</span>
            </h1>

            <p>
              Keep track of who paid, who owes, and settle up
              without the awkward math.
            </p>
          </div>

          <div className="hero-summary">
            <p>Total group spending</p>

            <h2>{formatMoney(total)}</h2>

            <div className="summary-footer">
              <span>
                {expenses.length}{" "}
                {expenses.length === 1 ? "expense" : "expenses"}
              </span>

              <span>
                {friends.length}{" "}
                {friends.length === 1 ? "friend" : "friends"}
              </span>
            </div>
          </div>
        </section>

        <section className="panel crew-panel">
          <span className="eyebrow">THE CREW</span>
          <h2>Your group</h2>

          <div className="friend-list">
            {friends.map((friend) => (
              <div className="friend-chip" key={friend}>
                <span className="friend-avatar">
                  {friend.charAt(0).toUpperCase()}
                </span>

                <span>{friend}</span>

                <button
                  className="remove-friend"
                  type="button"
                  onClick={() => removeFriend(friend)}
                  disabled={friends.length <= 2}
                  aria-label={`Remove ${friend}`}
                  title="Remove friend"
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <form className="add-friend-form" onSubmit={addFriend}>
            <input
              type="text"
              value={newFriend}
              onChange={(event) => setNewFriend(event.target.value)}
              placeholder="Add a friend's name"
              maxLength={40}
              aria-label="Friend's name"
              required
            />

            <button
              className="secondary-button"
              type="submit"
              disabled={friends.length >= 6}
            >
              Add friend
            </button>
          </form>

          <p className="helper-text">
            Expenses are split equally among everyone in the group.
          </p>
        </section>

        <div className="content-grid">
          <section className="panel">
            <span className="eyebrow">NEW ENTRY</span>
            <h2>Add an expense</h2>

            <form className="expense-form" onSubmit={addExpense}>
              <label>
                What was it for?
                <input
                  type="text"
                  value={description}
                  onChange={(event) =>
                    setDescription(event.target.value)
                  }
                  placeholder="e.g. Dinner, groceries"
                  required
                />
              </label>

              <label>
                Amount (₹)
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  placeholder="0.00"
                  required
                />
              </label>

              <label>
                Who paid?
                <select
                  value={paidBy}
                  onChange={(event) => setPaidBy(event.target.value)}
                >
                  {friends.map((friend) => (
                    <option key={friend} value={friend}>
                      {friend}
                    </option>
                  ))}
                </select>
              </label>

              <button className="primary-button" type="submit">
                + Add expense
              </button>
            </form>
          </section>

          <section className="panel">
            <span className="eyebrow">THE BREAKDOWN</span>
            <h2>Expense history</h2>

            {expenses.length === 0 ? (
              <p className="empty-message">
                Your expenses will appear here.
              </p>
            ) : (
              <div className="expense-list">
                {expenses.map((expense) => (
                  <div className="expense-row" key={expense.id}>
                    <div className="expense-details">
                      <strong>{expense.description}</strong>
                      <span>Paid by {expense.paidBy}</span>
                    </div>

                    <strong className="expense-amount">
                      {formatMoney(expense.amount)}
                    </strong>

                    <button
                      className="delete-button"
                      type="button"
                      onClick={() => deleteExpense(expense.id)}
                      aria-label={`Delete ${expense.description}`}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="expense-total">
              <span>Total expenses</span>
              <strong>{formatMoney(total)}</strong>
            </div>
          </section>
        </div>

        <section className="panel balance-panel">
          <span className="eyebrow">SETTLE UP</span>
          <h2>Who owes what?</h2>

          <p className="helper-text">
            Each person’s share is {formatMoney(share)}.
          </p>

          <div className="balance-list">
            {balances.map(({ name, balance }) => (
              <div className="balance-row" key={name}>
                <span>{name}</span>

                <strong
                  className={
                    balance > 0
                      ? "balance-positive"
                      : balance < 0
                      ? "balance-negative"
                      : "balance-even"
                  }
                >
                  {balance > 0
                    ? `Gets back ${formatMoney(balance)}`
                    : balance < 0
                    ? `Owes ${formatMoney(Math.abs(balance))}`
                    : "All settled"}
                </strong>
              </div>
            ))}
          </div>
        </section>

        <footer className="footer">
          SplitEasy · Sharing expenses, made simple.
        </footer>
      </main>
    </div>
  );
}

export default App;