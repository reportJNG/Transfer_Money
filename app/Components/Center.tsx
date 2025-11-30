'use client'
import { useState } from 'react';
import styles from './Center.module.css';
import Messages from './Messages';
import { load } from '../routes/Ex';
import { MdAttachMoney } from 'react-icons/md';
export default function Center() {

const [from,setFrom]=useState('USD');
const [to,setTo]=useState('EUR');
const [start,setStart]=useState(1);
const [total,setTotal]=useState(0);
const [bad,setBad]=useState(false);
const [loading,setLoading]=useState(true);
const currency = [
  'USD',
  'EUR',
  'GBP',
  'JPY',
  'CNY',
  'AUD',
  'CAD',
  'CHF',
  'NZD',
  'SEK',
  'NOK',
  'DKK',
  'AED',
  'SAR',
  'TRY',
  'INR',
  'KRW',
  'ZAR',
  'BRL',
  'MXN',
  'DZD'
];
const loadermoney = async()=>{
  if((start>999999999999999 || start<1) || from===to){
    setBad(true);
    setTimeout(() => {
        setBad(false);
    }, 3000);
    return;
  }
  setLoading(false);
  try{
    const rates = await load({from,to});
    const t =Number(rates*start);
    setTotal(t);
  }
  catch(err){
    console.log('something bad happend',err);
  }
  finally{
    setLoading(true);
  }
}
const rest=()=>{
  setFrom('USD');
  setTo('EUR');
  setStart(1);
  setTotal(0);

}
  return(

    <div className={styles.container}>
        {bad&&<Messages txt='Something is bad ❌'/>}
        {loading&&
        <div className={styles.box}>
              <h2 className={styles.title}>Exchange Money</h2>
                    <p className={styles.pp}>Choose How Much Then Click</p>
                <div className={styles.insidebox}>
                  <div className={styles.frombox}>
                  <select name="moneyfrom" value={from} onChange={(e)=>setFrom(e.target.value)} >
                    {currency.map((val,i)=> <option key={i}>{val}</option> )}
                  </select>
                  <input type='number' max={999999999999999} min={1} required placeholder='From...' value={start} onChange={(e)=>setStart(Number(e.target.value))} /><MdAttachMoney/></div>
                    <div className={styles.tobox}>
                      <select name="moneyfrom" value={to} onChange={(e)=>setTo(e.target.value)} >
                        {currency.map((val,i)=> <option key={i}>{val}</option> )}
                      </select>
                      <input type='number' max={999999} min={1} readOnly placeholder='to...' value={total} onChange={(e)=>setTotal(Number(e.target.value))} /><MdAttachMoney/>
                    </div>
                    <div className={styles.centerbutton}>
                          <button className={styles.btn} onClick={loadermoney}>Convert</button>
                          <button className={styles.btnreset} onClick={rest}>Rest</button>
                    </div>
                </div>
        </div>}
        {!loading&&<p className={styles.ifloadingt}>Loading...</p>}

    </div>
  )
}