  

How can two laptops send text to each other using only sound? You'd need physics (waves), Fourier analysis, modulation (FSK/QAM) and error correction. Build it with a speaker and a mic.

> prerequisits :
> - just be curious , i have tried to explain everything from first principle
> - will take 15 mins of your time 


- giving each pic a number 
- 


  -----
How can two laptops send text to each other using only sound? You'd need physics (waves), Fourier analysis, modulation (FSK/QAM) and error correction. Build it with a speaker and a mic.

assume two laptops on table and have no supply of internet , no ethernet ,no bluetooth, nor wifi , but only have a speaker and a microphone , can they still communicate ? 

surprisingly yes !! .

The laptop doesn't need to somehow turn the characters into sound. Instead, we can encode information into properties of a sound wave, play that wave through a speaker, capture it with a microphone, and reconstruct the original data on the other side.

this simple idea will encounter with the deep collection of computer science & engineering , waves , sampling , fourier analysis , modulation, signal detection , synchronization , noise and error correction.

so lets first understand how a sound looks like in motion , how a normal speaker and microphone work eachother to establish a proper communication.

when we talk we produce sound , but the sound is in wave form and it is analog . which means if we draw the whole sound in waveform it will be look like this 

![[Pasted image 20261025140935.png]]


#### how a sound travels through microphone to speaker 
now imagine a you are speaking through a microphone and at the other end there is a speaker connected to it. when you speak the analog sound wave hit the thin diaphragm (the thin, semi-rigid membrane (often shaped like a cone, dome, or flat sheet) that vibrates back and forth to push air and convert electrical signals into audible sound waves or vice versa) attached to a coil and magnet as mentioned in the below image. here the copper spring is known as solenoid when the sound waves hit the thick diaphragm which causes the solenoid to move back and forth. that is the time when analog waves such as sound energy is converted into electricity which is also known as mic level. but the converted energy is so very tiny which is in millivolts we need preamplifiers (which boosts the fragile weak audio signal to clean line level without adding extra noise or distortion)

![[a_37.jpg]]

but wait there is still a question , how the sound waves we spoke which are in waveform means the wavelength can be anything right at this point the sound waves are converted to tiny electrical volts , it could be in any measurements like `1.123mV`, `1.124mV`, or `1.123999mV` (which is still not digital here) . how this different measurement going to convert it into binary 1 and 0's ?. 

after the conversion the tiny electrical signal travel through copper wire(XLR or audio cable) , comes to ADC (analog to digital converter) and this is the exact moment the strong analog electricity gets sliced, rounded, and turned into digital code.

but the process is very short and important one, how the ADC convert unpredictable , infinite analog voltage to digital ones.

this technique is called pulse code modulation(PCM) 

#### how pulse code modulation process looks like 

has three processes , those are 

-  sampling 
- quantization 
- encoding 

1. **sampling** : process of measuring the amplitude of a continuous-time signal at discrete instants. the analog signal is constantly changing , because the voltage never stands still so in this process the ADC uses a switch and capacitor to freeze the voltage for a split second , this is called sample , if our sample follows CD quality , our ADC would look the sample for 44100 times a second. (the absolute limit of human hearing is from 20Hz to 20KHz, so the audio CD use a sampling rate 44.1 kHz (2 × 20 kHz = 40 kHz, leaving a small safety margin)), which introduces us to a mathematical theorem which is mentioned below : 


	The Nyquist-Shannon Theorem

	To accurately capture a continuous wave without distorting it (an effect called _aliasing_), you must sample at a frequency  f<sub>s</sub> that is at least **twice** the highest frequency component  f<sub>max</sub>  contained within the incoming analog wave




		fₛ ≥ 2 · fₘₐₓ




 2. **quantization**: its i kind of digital ruler , here comes a term bits depth which plays a crucial role. the ADC will have different variants such as 16-bit ADC , 24-bit ADC . which can be  
 
```
2^16 = 65,536 levels 
2^24 = 16,777,216 levels 
```

when the ADC measures the frozen volt, it rounds it to absolute nearest marking on its ruler. you can see the graphical representation below : 

![[Pasted image 20261025174516.png]]


if it does not make sense right lemme give a other example , assume you have some readings such as 10.3333 mm (milimeter) , you will round this one to 10mm . this same scenario happens here but with tiny voltages. but you would have a doubt if we round up those tiny voltages here there will some mathematical error that will be left out , what about it ??. this left over rounding measurement is called quantization noise. but when you use ADC with higher level this noise would become so small , normal humans wont notice that tiny left out parts. so i think you also understand the term bit depth , which is nothing but how many different voltage levels the ADC can distinguish when it measures the signal. so the equation goes like higher bit depth is more precise the measurement.

3. Encoding : in this process we give binary name to the converted markings from the quantization . 

for example , lets assume a simple 4-bit ADC which has only (2<sup>4</sup> = 16 markings), the process looks like this :

```
- step 0 :  0000 (lowest volatge )
- step 1 : 00001 
- ...
- step 7 : 0111 (mid voltage)
- ...
- step 15 : 1111(highest volt)
```

If the analog wave passes by and the ADC captures a snapshot that rounds perfectly to Step 7, the ADC  produces the electrical state: 0 1 1 1.

by repeating this for 44100 times per second, the ADC produces continuous stream of binary words. finally we have converted analog waves into digital ones. also as we can see the PCM method is a very complex one so there is another and simple one called data modulation , you can check it out here. 

so till here you understood how a analog sound signal travels from microphone to a speaker by converting analog signal to digital ones , but what if i already have the stored digital data of the already collected sound , i need to reproduce it in analog sound again ?

#### introduction to DAC 

the inverted image of ADC is DAC, which is digital to analog converter. you already read about the ADC, so small definition is enough to understand about it , so if we need to reconstruct the stored digital data of a sound into analog sound we use this device DAC. 

as the letters jumbled the device also work in the reverse order of ADC. so now assume we have the stored data of a sound have , in order to convert that into again the analog waves the process looks like this 

During playback, a DAC reads those numbers sequentially and converts each into a corresponding voltage level. By outputting these voltage levels rapidly and continuously, the DAC reconstructs a close approximation of the original analog waveform. This reconstructed signal is then passed to an amplifier, which amplifies it before driving speakers or headphones.

again the signal chain looks like this exactly 

- Digital source (phone, computer, streaming device) which outputs binary audio data
- DAC reads the data and outputs an analog voltage signal
- amplifier increases the signal to a level that can drive speakers or headphones
- Speakers or headphones convert the electrical signal into physical sound waves

as simple as that.  

#### what if i already have the number with me ?

so far we cover how sound moves through ADC turning analog wave to digital and how DAC reconstructs it . but what if i already have the message (in binary) with me , what sound i need to make so the receiver recovers the intended message.

you may think that is what DAC do right ? but there are two different jobs, DAC only does one of them. deciding what sound to make (is what a software does) and turning those samples into sound(is what DAC does ). so lets not mix them.

so lets assume that i wrote a message "Hi" , which in ASCII 72 and 105 which are in bytes 01001000 01101001 that is 16 bits to send. now you could easily say that if we represent 1 as loud sound and 0 as silence we can establish a communication but we cant , lot of factors affects it. such as :

- if you go step back few meters from the receiver , the sound get weaken and the receiver may think it is as 0 (zero) instead of 1.
- and the room echo beeps sound even after you stop , so the sound hanging in the air cause the receiver to take it as 1.
- and the background noise will fills the silence so you cant just assume not noise means no signals and it is 0 (zero)

so here we introduce specifically the **FSK (frequency shift keying) modulation**

in the previous section itself we mentioned another type of modulation PCM which quantizes and samples analog signals to digital ones , here FSK is a digital modulation technique in which frequency of the carrier signal( its a stable , continuous wave form , usually a sine wave , it not all carries any info by itself but it is modified to transfer data. ) varies according to the frequency itself. the process modulation is combining the original wave which contains the data with this carrier signal wave. and it has many categories , it depends on with respect what we are producing the final wave from a original wave. 

![[Pasted image 20261026212227.png]]

as we can see a wave has it own different components , and the modulation of the wave varies according to these components. 

```
                         MODULATION
                              │
             ┌────────────────┴────────────────┐
             │                                 │
        ANALOG                              DIGITAL
             │                                 │
     ┌───────┼───────┐              ┌──────────┼──────────┐
     │       │       │              │          │          │
     AM     FM      PM             ASK        FSK        PSK
     │       │       │              │          │          │
     │       │       │              │          │     ┌────┼────┐
     │       │       │              │          │     │    │    │
    DSB      │       │              │        BFSK   BPSK QPSK 8-PSK
    SSB      │       │              │
    VSB      │       │              │
             │       │              │
             └───────┴──────────────┴───────────────┐
                                                    │
                                                   QAM
                                                    │
                                      ┌─────────────┼─────────────┐
                                      │             │             │
                                    16-QAM        64-QAM       256-QAM
```

this is how the modulation divided into its types, every other modulation uses the other components of the wave, like amplitude modulation(AM) which varies with the amplitude of the wave , phase modulation(PM) which varies with the phase of the wave.   

 and here we are talking about FSK (frequency shift keying) modulation which as we said varies with the frequency of the wave, a frequency of the wave in measures by how many waves can pass a imaginary line per a second.

![[Pasted image 20261026213218.png]]

in this image you can see the difference between the low frequency wave and high frequency wave. and in the FSK modulation the wave turn into like this (take a look at the below image) as we can see it is changing on the basis of frequency of a wave.

![[Pasted image 20261026213354.png]]

in simple words here we give the bit "1" a pitch and bit "0" a another pitch ,for example 1 represents 2000Hz and 0(zero) represents 1000Hz , each tone lasting around 10ms. 

in math we can represent this each bit in 

```
s(t) = A \cos(2\pi f_1 t) \quad \text{for Binary 1}

s(t) = A \cos(2\pi f_2 t) \quad \text{for Binary 0}
```

here :

f1 : frequency used to represent the binary 1
f2 : frequency used to represent the binary 0.
t : representing time , it shows how long the signal been running 
A : amplitude of the signal (check the image : XXXX)

so far we understood how the FSK works for now , lets go through how the receiver laptop manages this modulated carrier wave.

#### the receiving laptop : demodulation 

demodulation is also a process of extracting the intend info from the modulated carrier wave. and this demodulation is done with the help of demodulator. a demodulator can change the carrier wave of any of the wave property (amplitude , frequency or phase) back to original message signal. 

one thing to remember is the demodulation process always need to match the modulation process, for example if the sender used FSK modulation the receiver should use the FSK demodulation.

and every modulation has its own matching demodulation 

example :

- ASK (amplitude shift keying ) need amplitude demodulation 
- PSK (phase shift keying ) need phase demodulation 
- FSK (frequency shift keying) need frequency demodulation

now here we are using FSK and now our job is to find out which frequency in present in each tone
 
so now how do we find out the frequency ?? actually there are many ways, for example 
- frequency descriminator /PLL : keeping track of the frequency constantly like  in FM radio
- zero-crossing counter : a device, circuit, or algorithm that counts the number of times a waveform transitions across the zero-amplitude (or zero-voltage) reference line

but here we have an advantage , FSK has only two possible waves such as 1000Hz and 2000Hz. so we dont need to measure frequency here, hence we ask
	"is this window more like 1000Hz or 2000Hz?"
this is called non-coherent FSK detection , and this is what we are going to use now.


lets go through step by step :

step 1: cutting into windows 
 in the modulation we mentioned that each bit last 10ms. so at 44100 samples per second 

```
0.010 (10ms) x 44100 = 441 sample per bit 
```

the receiver cuts the sample one into 441 chunks , why we used exactly 44100 is mentioned in the Nyquist sampling theorem. so the each chunk will become 1 bit . (here comes a question how we define the first chunk here , how do we know that ? we will justify that in next section )

step 2 : multiplying and adding 

lets take one window (one bit )  and multiply it , sample by sample , with a reference wave at 2000Hz , then add everything up.

- if the received wave is 2000Hz , both wave rise and fall together and the sum is must big and all products are positive 
- if the received wave is 1000Hz , the waves drift out of step and the product cancel , the sum is near to zero 

![[Pasted image 20261101190136.png]]


but there is a catch in it , the sound travels through air right ? so the waves arrives with an unknown shift, if it arrives a little of a cycle late , our reference and the wave are out of step and the sum becomes zero even though the frequency is correct. the fix here is to use the two reference waves at the same frequency , a cos and sin. one of'em always catches the signal. we square both sum and add them 

```
I = sum ( x[N] . cos (2π f n /  fs )
Q = sum( x[n] . sin(2π f n / fs ))
energy(f) = I^2 + Q^2
```

these numbers dont care about the phase , so it works no matter when the wave arrives. this is what makes it non-coherent detection.

step 3: deciding the bit

so far , for every window we get two numbers , energy at 1000Hz and energy at 2000Hz. the bigger one wins always. :

```
bit = 1 if energy(2000Hz) > energy(1000Hz) , else 0(zero)
```

here you can notice we never compare against a fixed level. if you move laptop back and the forth sound gets quieter or louder depending on the distance , both energies shrink together and the winner stays the same. this solves the "weak sounds like 0" problem from the ON/OFF section

step 4 : FFT or goertzel , which one will suit ?

the sum we got here is one bin of the fourier transform, the strength of one frequency inside the window. there are two common ways to get it.

- FFT (fast fourier transform ) calculates the strength of every frequency at once. useful when you dont know what you are looking for, wasteful when you only need two.
- goertzel algorithm computes only the frequencies you ask for, using a cheap repeating formula. for our case its built for this job, and this how the DTMF telephones detected which key you pressed.

both gives the same number for the frequency you care about.

step 5 : bits back to text 

here the receiver groups this bits into bytes : `01001000 01101001` becomes 72 and 105, and in ASCII gives the word `Hi`, the whole chain works in reverse of the sender.

## synchronization , framing and error detection

so far the receiver cuts window starting from sample 0 right ? , but the message can begins at any random moment. if we are off by even the 5 ms , every window contains half of one bit and half of the next , and the output will be garbage. this is the question i left open earlier: how does the receiver know where the first chunk starts ? three tool solve it 

1. a preamble to find the start 

before the data, the sender will plays a short chirp: a tone that'll sweeps smoothly from low to high pitch (like 700Hz to 2300Hz in a quarter second). the receiver slides a copy of that chirp along the recording and measures how well they match at each position. a chirp matches itself at only one position, so the score has one sharp peak and that peak is exactly where the message begins. voices or fans or echoes dont look like chirp, so they barely disturb it.


![[Pasted image 20261126210019.png]]


2. framing , so it knows where the message will end 

```
[ chirp ] [ length: 1 byte ] [ message bytes ] [ CRC: 2 bytes ]
```

the length byte tells the receiver how many bits to read. after that it stops listening instead of decoding silence as data, that is framing 

3. a CRC , so it knows if the message is right 

CRC stands for cyclic redundancy check , treats the message bytes as one whole huge number , divided it by a fixed number , and keeps the remainder. the sender attaches this 2 bytes remainder at the end. the receiver repeats the division . if it is remainder differs , at least one bit flipped somewhere in the air , and message is thrown away. a 16 bit CRC catches every burst of errors up to 16 bits long and nearly all other corruption.

a CRC can detect errors but cannot fix it, the fix is retransmission : the receiver send back a short ACK (acknowledged) message when the CRC passes, and the sender repeats the message if no ACK arrives. since the receiver now needs to talk back, the second laptop uses the same speaker and mic trick in the other direction

two other options for fixing  error without a resend are forward error correction codes such as Hamming and Reed Solomon. they add extra bits so the receiver can repair a few flipped bits on its own. they cast speed , because you send bits per message.


## lets put it together now 

here is the whole journey in short

#### laptop A (sender)

1. text 'Hi' becomes bytes as  72, 105
2. wrap them in a frame of length (2), the two bytes and the CRC
3. turn every bit into 10ms of tone : 1000Hz for 0 and 2000Hz for 1
4. put the chirp in front 
5. software produces 44100 numbers per second and the DAC turns those into voltage, the amplifier boosts them and the speaker pushes the air now
#### laptop B (receiver)

1. the mic turns air pressure into a small voltages, the preamp boosts it and the ADC samples it 44100 times per second 
2. correlate with the chirp to find the exact start
3. cut the rest into 441 sample windows 
4. for each window , compare energy at 2000Hz and 1000Hz (COS and SIN together ) to decide the bit 
5. group bits into bytes , check the CRC and if it passes , show the message 'Hi'

## some limitations and conclusion 

- speed : 10ms per bit is 100 bits per second, about 12 character per second . a long tweet takes half a minute, shorter bits are way faster but the tones get harder to tell apart.
- range and noise : this works across a table , not across a room i assume. fans, voices and keyboard clicks add energy at your two frequencies and can flip a decision.
- echoes : the room echo of one bit lands inside the next bits window. slowingdown gives echoes time to die out before the next bit.
- hardware : laptop speakers and mics are weak at low and very high frequencies actually, which is why we stay around 1-2kHz , where they are strongest.
- error handling : only with help of CRC we can detect errors but cant fix them 

## closing thought 

nothing in this whole chain is specific to sound, if you replace the speaker with an LED and the mic with a light sensor , and the same idea works with light. replace them with antennas and you get radio, that simple it is. in every case you encode bits into a property of a wave , the other side measures that property , and a checksum tells you whether you got it right . that single idea sits underneath wifi, bluetooth and even your phone data as well.

