Join() gjør at hovedtråden venter til den aktuelle tråden er ferdig.

Uten Join(), kan hovedprogrammet fortsette før dronene er ferdige.
vi får først ( Alle droner har fullført flyvningen gjennom sjekkpunktene). selv om dronene fortsatt flyr
Drone Drone 1 is passing through checkpoint 1.
Drone Drone 2 is passing through checkpoint 1.

---

---

---

---

---

Med join
Hovedtråden starter Drone 1 og Drone 2.
Begge dronene flyr samtidig.
Hovedtråden venter med Join().

Når begge droner er ferdig med fly via sjekkpoent
får vi Alle droner har fullført flyvningen gjennom sjekkpunktene.

DEL A er mer kode
Thread thread1 = new Thread(() => simulator.DroneFly(drone1));

Thread thread2 = new Thread(() => simulator.DroneFly(drone2));

Console.WriteLine("Starting av kontrolltårn og droner fly...");

thread1.Start();
thread2.Start();

// Wait for both threads to complete
thread1.Join();
thread2.Join();

DEL B midre kode

    Task task1 = simulator.DroneFlySimulationAsync(drone3);
    Task task2 = simulator.DroneFlySimulationAsync(drone4);

    await Task.WhenAll(task1, task2);
