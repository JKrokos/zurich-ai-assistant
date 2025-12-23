import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import DailyPlan from "./components/DailyPlan";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Daily one-shot AI plan based on weather and traffic */}
        <DailyPlan />
      </main>
      <Footer />
    </div>
  );
}

export default App;
